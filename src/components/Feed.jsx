import { useEffect, useState } from "react";
import axios from "axios";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ThumbsUp, MessageCircle, Megaphone, Send } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

function CommentList({ post, API }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get(`${API}/posts/${post.post_id}/comments`);
        setComments(data);
      } catch (e) {}
      setLoading(false);
    })();
  }, [post.post_id, API]);

  const submit = async () => {
    if (!text.trim()) return;
    try {
      const { data } = await axios.post(`${API}/posts/${post.post_id}/comments`, { content: text });
      setComments([...comments, data]);
      setText("");
    } catch (e) {}
  };

  return (
    <div className="border-t border-slate-100 dark:border-slate-800 mt-3 pt-3 space-y-3">
      {loading && <div className="text-xs text-slate-500">Loading...</div>}
      {comments.map((c) => (
        <div key={c.comment_id} className="flex gap-2">
          <Avatar className="h-7 w-7"><AvatarImage src={c.author_picture} /><AvatarFallback className="text-[10px]">{c.author_name?.[0]}</AvatarFallback></Avatar>
          <div className="flex-1 rounded-lg bg-slate-50 dark:bg-slate-800/60 px-3 py-2">
            <div className="text-xs font-semibold">{c.author_name}</div>
            <div className="text-sm">{c.content}</div>
          </div>
        </div>
      ))}
      <div className="flex gap-2 items-end">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment..." rows={1} className="text-sm min-h-[36px]" data-testid={`comment-input-${post.post_id}`} />
        <Button size="icon" onClick={submit} disabled={!text.trim()} data-testid={`comment-send-${post.post_id}`}>
          <Send className="h-4 w-4" strokeWidth={1.5} />
        </Button>
      </div>
    </div>
  );
}

export default function Feed() {
  const { user, API } = useAuth();
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [type, setType] = useState("post");
  const [openComments, setOpenComments] = useState({});
  const [posting, setPosting] = useState(false);

  const load = async () => {
    try {
      const { data } = await axios.get(`${API}/posts`);
      setPosts(data);
    } catch (e) {}
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submit = async () => {
    if (!content.trim()) return;
    setPosting(true);
    try {
      await axios.post(`${API}/posts`, { content, type });
      setContent("");
      setType("post");
      load();
    } catch (e) {}
    setPosting(false);
  };

  const toggleLike = async (post) => {
    try {
      const { data } = await axios.post(`${API}/posts/${post.post_id}/like`);
      setPosts((prev) => prev.map((p) => p.post_id === post.post_id ? { ...p, liked_by_me: data.liked, likes_count: data.likes_count } : p));
    } catch (e) {}
  };

  const initials = user?.name?.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="space-y-4">
      {/* Composer */}
      <Card className="border-slate-200 dark:border-slate-800 rounded-xl">
        <CardContent className="p-4 space-y-3">
          <div className="flex gap-3">
            <Avatar className="h-10 w-10"><AvatarImage src={user?.picture} /><AvatarFallback className="bg-[#0F172A] text-[#CAA952] text-xs">{initials}</AvatarFallback></Avatar>
            <Textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder={user?.role === "admin" ? "Share an announcement or update..." : "Share something with your batch..."} rows={2} className="resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-slate-50 dark:bg-slate-800/60 rounded-xl" data-testid="post-composer-input" />
          </div>
          <div className="flex items-center justify-between gap-2">
            {user?.role === "admin" ? (
              <button
                onClick={() => setType(type === "announcement" ? "post" : "announcement")}
                className={`text-xs px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 transition-colors ${type === "announcement" ? "bg-[#CAA952] text-[#0F172A]" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}
                data-testid="post-type-toggle"
              >
                <Megaphone className="h-3.5 w-3.5" strokeWidth={1.5} /> {type === "announcement" ? "Announcement" : "Make announcement"}
              </button>
            ) : <span />}
            <Button onClick={submit} disabled={posting || !content.trim()} className="bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100" data-testid="post-submit-btn">
              {posting ? "Posting..." : "Post"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Posts */}
      {posts.length === 0 && (
        <Card className="border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
          <CardContent className="py-10 text-center text-sm text-slate-500">No posts yet. Be the first to share something.</CardContent>
        </Card>
      )}
      {posts.map((p) => (
        <Card key={p.post_id} data-testid={`post-${p.post_id}`} className={`border-slate-200 dark:border-slate-800 rounded-xl ${p.type === "announcement" ? "border-l-4 border-l-[#CAA952]" : ""}`}>
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <Avatar className="h-10 w-10"><AvatarImage src={p.author_picture} /><AvatarFallback className="bg-[#0F172A] text-[#CAA952] text-xs">{p.author_name?.[0]}</AvatarFallback></Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{p.author_name}</span>
                  {p.author_role === "admin" && <Badge className="bg-[#CAA952]/15 text-[#CAA952] hover:bg-[#CAA952]/15 text-[10px] uppercase tracking-wider">Placement Cell</Badge>}
                  {p.type === "announcement" && <Badge className="bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 hover:bg-rose-100 text-[10px] uppercase tracking-wider"><Megaphone className="h-3 w-3 mr-1" /> Announcement</Badge>}
                </div>
                <div className="text-xs text-slate-500">{new Date(p.created_at).toLocaleString()}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap">{p.content}</p>
            <div className="mt-4 flex items-center gap-1 -mx-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => toggleLike(p)}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${p.liked_by_me ? "text-[#CAA952] font-semibold" : "text-slate-600 dark:text-slate-400"}`}
                data-testid={`like-btn-${p.post_id}`}
              >
                <ThumbsUp className="h-4 w-4" strokeWidth={1.5} /> Like {p.likes_count > 0 && <span>({p.likes_count})</span>}
              </button>
              <button
                onClick={() => setOpenComments({ ...openComments, [p.post_id]: !openComments[p.post_id] })}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors"
                data-testid={`comment-btn-${p.post_id}`}
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} /> Comment {p.comments_count > 0 && <span>({p.comments_count})</span>}
              </button>
            </div>
            {openComments[p.post_id] && <CommentList post={p} API={API} />}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
