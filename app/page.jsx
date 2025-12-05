"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const [form, setForm] = useState({"name": "", "email": "", "message": ""});
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };
  
  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      
      const data = await res.json();
      
      if (data.success) {
        setDone(true);
        setForm({"name": "", "email": "", "message": ""});
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  
  return (
    <div>
      <nav className="glass" style={{position:"fixed",top:0,width:"100%",padding:"16px 0",zIndex:50,background:"rgba(102,126,234,0.9)",backdropFilter:"blur(12px)"}}>
        <div className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <h1 className="gradient-text" style={{fontSize:24,fontWeight:700}}>AI Content Blog Maker</h1>
          <div style={{display:"flex",gap:24}}>
            <a href="#features" style={{color:"white",textDecoration:"none"}}>Features</a>
            <a href="#pricing" style={{color:"white",textDecoration:"none"}}>Pricing</a>
            <a href="#testimonials" style={{color:"white",textDecoration:"none"}}>Reviews</a>
            <a href="#faq" style={{color:"white",textDecoration:"none"}}>FAQ</a>
            <a href="#contact" style={{color:"white",textDecoration:"none"}}>Contact</a>
          </div>
        </div>
      </nav>

      <main style={{paddingTop:80}}>
        <section style={{textAlign:"center",padding:"120px 24px",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div className="container">
            <h1 style={{fontSize:64,fontWeight:900,marginBottom:24,lineHeight:1.2}}>Revolutionize Blogging with AI Blog Makers</h1>
            <p style={{fontSize:24,opacity:0.9,marginBottom:40,maxWidth:800,margin:"0 auto 40px"}}>Leverage AI to create high-quality, engaging blog posts faster and smarter than ever before.</p>
            <button style={{padding:"16px 48px",fontSize:18,fontWeight:700,background:"rgba(255,255,255,0.3)",border:"none",borderRadius:12,cursor:"pointer",color:"white"}}>Get Started Now</button>
          </div>
        </section>

        <section id="features" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Features</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>✨</div><h3 style={{fontSize:20,marginBottom:12}}>AI-Powered Blog Generation</h3><p style={{opacity:0.8}}>Generate full blog posts in minutes with AI that understands your objectives and audience.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>📚</div><h3 style={{fontSize:20,marginBottom:12}}>Customizable Templates</h3><p style={{opacity:0.8}}>Access a library of templates for various industries and niches to match your brand's tone and style</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🎯</div><h3 style={{fontSize:20,marginBottom:12}}>SEO Optimization Tools</h3><p style={{opacity:0.8}}>Ensure your blogs rank higher on search engines with built-in keyword suggestions and optimizations.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🤖</div><h3 style={{fontSize:20,marginBottom:12}}>AI-Powered Topic Suggestions</h3><p style={{opacity:0.8}}>Discover trending blog topics and ideas tailored to your audience and niche.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🖋️</div><h3 style={{fontSize:20,marginBottom:12}}>Consistent Writing Style</h3><p style={{opacity:0.8}}>Maintain a professional tone and messaging across all your blogs with AI-driven content consistency.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>📈</div><h3 style={{fontSize:20,marginBottom:12}}>Analytics Dashboard</h3><p style={{opacity:0.8}}>Track the performance of your AI-generated blogs with real-time analytics and insights.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>🌐</div><h3 style={{fontSize:20,marginBottom:12}}>Multilingual Content Support</h3><p style={{opacity:0.8}}>Create blogs in multiple languages to reach global audiences seamlessly.</p></div>
          <div className="glass" style={{padding:32,textAlign:"center"}}><div style={{fontSize:48,marginBottom:16}}>⚡</div><h3 style={{fontSize:20,marginBottom:12}}>Fast Content Delivery</h3><p style={{opacity:0.8}}>Generate lengthy and detailed articles within minutes without compromising quality.</p></div>
          </div>
        </section>

        <section id="pricing" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Pricing</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Starter</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$29<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Basic blog generation</li><li style={{padding:8}}>✓ Customizable templates</li><li style={{padding:8}}>✓ Topic suggestions</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Pro</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$79<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Advanced SEO tools</li><li style={{padding:8}}>✓ Analytics dashboard</li><li style={{padding:8}}>✓ Consistent style generator</li><li style={{padding:8}}>✓ Multilingual support</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          <div className="glass" style={{padding:48,textAlign:"center"}}><h3 style={{fontSize:32,marginBottom:16}}>Enterprise</h3><div style={{fontSize:48,fontWeight:900,marginBottom:24}}>$199<span style={{fontSize:16,opacity:0.7}}>//month</span></div><ul style={{listStyle:"none",marginBottom:32,textAlign:"left"}}><li style={{padding:8}}>✓ Team collaboration tools</li><li style={{padding:8}}>✓ Priority support</li><li style={{padding:8}}>✓ Unlimited custom templates</li><li style={{padding:8}}>✓ In-depth analytics</li></ul><button style={{background:"rgba(255,255,255,0.3)"}}>Get Started</button></div>
          </div>
        </section>

        <section id="testimonials" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Testimonials</h2>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(300px, 1fr))",gap:32}}>
            <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>The AI Content Blog Maker has revolutionized the way we produce content. It's fast, efficient, and produces high-quality articles that resonate with o</p><div><strong>Jane Doe</strong> - Content Manager</div></div>
          <div className="glass" style={{padding:32}}><div style={{fontSize:20,color:"#fbbf24",marginBottom:16}}>★★★★★</div><p style={{fontStyle:"italic",marginBottom:20}}>I never imagined blogging could be this easy! The SEO tools and topic generation features have been game-changers for me.</p><div><strong>John Smith</strong> - Freelance Blogger</div></div>
          </div>
        </section>

        <section id="faq" className="container" style={{padding:"80px 24px"}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>FAQ</h2>
          <div>
            <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>What is AI content generation?</h3><p style={{opacity:0.8}}>AI content generation involves using artificial intelligence tools to create written material, such as blog posts, based on user inputs and predefined parameters.</p></div>
          <div className="glass" style={{padding:24,marginBottom:16}}><h3 style={{fontSize:18,marginBottom:12}}>Can AI replace human writers?</h3><p style={{opacity:0.8}}>AI enhances human writers by automating repetitive tasks and generating ideas, but human creativity and editorial input are essential for truly compelling content.</p></div>
          </div>
        </section>

        <section id="contact" className="container" style={{padding:"80px 24px",maxWidth:600}}>
          <h2 className="gradient-text" style={{fontSize:48,textAlign:"center",marginBottom:48}}>Contact Us</h2>
          <div className="glass">
            {done ? (
              <div style={{textAlign:"center"}}>
                <h2 style={{fontSize:32,marginBottom:16}}>✓ Thank You!</h2>
                <p style={{marginBottom:24}}>We'll be in touch soon.</p>
                <button onClick={() => setDone(false)}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Your Name</label><input type="text" name="name" placeholder="" required={true} value={form.name} onChange={handleChange} /></div>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Your Email</label><input type="email" name="email" placeholder="" required={true} value={form.email} onChange={handleChange} /></div>
                                <div style={{marginBottom:16}}><label style={{display:"block",marginBottom:8,fontWeight:600}}>Your Message</label><textarea name="message" placeholder="" required={true} value={form.message} onChange={handleChange} rows="5" /></div>
                
                {error && <div style={{padding:16,background:"#ef4444",borderRadius:8,marginBottom:16,marginTop:16}}>{error}</div>}
                
                <button type="submit" disabled={loading} style={{marginTop:24,opacity:loading?0.5:1}}>
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="glass" style={{padding:"48px 24px",textAlign:"center",marginTop:80}}>
        <p>© 2024 AI Content Blog Maker - Built with AI</p>
      </footer>
    </div>
  );
}
