"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Heart, LogOut, Mail, Package, ShieldCheck, UserRound } from "lucide-react";
import { getApps, initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, sendEmailVerification, GoogleAuthProvider, signInWithPopup, signOut, updateProfile, type Auth, type User } from "firebase/auth";

const config = { apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY, authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID };
const configured = Object.values(config).every(Boolean);
type Mode = "login" | "register" | "reset";
function friendly(error: unknown) {
  const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
  const messages: Record<string,string> = {
    "auth/invalid-credential":"Incorrect email or password. Please try again.",
    "auth/email-already-in-use":"This email is already registered. Try signing in.",
    "auth/weak-password":"Choose a stronger password.",
    "auth/invalid-email":"Enter a valid email address.",
    "auth/too-many-requests":"Too many attempts. Please try again later.",
    "auth/popup-closed-by-user":"Google sign-in was cancelled. Please try again.",
    "auth/popup-blocked":"Please allow pop-ups, then try again.",
    "auth/network-request-failed":"Please check your connection and try again.",
    "auth/account-exists-with-different-credential":"Sign in with your original method for this email."
  };
  return messages[code] || "We couldn't complete that request. Please try again or contact us.";
}
export default function AccountPanel() {
  const [auth,setAuth]=useState<Auth|null>(null);
  const [user,setUser]=useState<User|null>(null);
  const [loading,setLoading]=useState(configured);
  const [mode,setMode]=useState<Mode>("login");
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [confirm,setConfirm]=useState("");
  const [show,setShow]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [notice,setNotice]=useState("");
  const [verified,setVerified]=useState(false);
  useEffect(()=>{
    if(!configured) return;
    try {
      const app=getApps().find(a=>a.name==="rd-customer") ?? initializeApp(config,"rd-customer");
      const instance=getAuth(app);setAuth(instance);
      return onAuthStateChanged(instance,u=>{setUser(u);setVerified(!!u?.emailVerified);setLoading(false);},()=>{setError("Unable to connect to customer accounts.");setLoading(false);});
    } catch {setLoading(false);setError("Customer accounts are temporarily unavailable.");}
  },[]);
  function switchMode(next: Mode){setMode(next);setPassword("");setConfirm("");setShow(false);setError("");setNotice("");}
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();if(!auth||busy)return;setBusy(true);setError("");setNotice("");
    try {
      if(mode==="register"){
        if(password!==confirm){setError("Passwords do not match.");return;}
        if(password.length<8){setError("Use at least 8 characters.");return;}
        const result=await createUserWithEmailAndPassword(auth,email.trim(),password);
        try {await updateProfile(result.user,{displayName:name.trim()}); await sendEmailVerification(result.user);setNotice("Verification email sent. Please check your inbox.");}
        catch{setNotice("Account created. You can resend the verification email below.");}
        setUser(result.user);
      } else if(mode==="reset"){
        try {await sendPasswordResetEmail(auth,email.trim());} catch(e){if(!(typeof e==="object"&&e!==null&&"code" in e&&e.code==="auth/user-not-found"))throw e;}
        setNotice("If an account exists for that email, we have sent reset instructions.");
      } else await signInWithEmailAndPassword(auth,email.trim(),password);
      setPassword("");setConfirm("");
    }catch(e){setError(friendly(e));}finally{setBusy(false);}
  }
  async function google(){if(!auth||busy)return;setBusy(true);setError("");setNotice("");try{await signInWithPopup(auth,new GoogleAuthProvider());setPassword("");setConfirm("");}catch(e){setError(friendly(e));}finally{setBusy(false);}}
  async function logout(){if(!auth||busy)return;setBusy(true);setError("");try{await signOut(auth);setEmail("");setName("");switchMode("login");}catch(e){setError(friendly(e));}finally{setBusy(false);}}
  async function verify(){if(!user||busy)return;setBusy(true);setError("");setNotice("");try{await user.reload();setVerified(user.emailVerified);if(user.emailVerified){setNotice("Your email is verified.");}else{await sendEmailVerification(user);setNotice("Verification email sent. Check your inbox.");}}catch(e){setError(friendly(e));}finally{setBusy(false);}}
  const disabled=!auth||busy||loading;
  return <main className="account-main">
    <Link href="/" className="account-back"><ArrowLeft size={16}/> Back to shop</Link>
    <section className="account-layout">
      <div className="account-art"><img src="/bagru-heritage.webp" alt="Illustration of traditional Bagru hand block printing"/><div><p>ROOTED IN BAGRU, JAIPUR</p><h2>Crafted by hand.<br/>Loved for generations.</h2></div></div>
      <div className="account-card">
        <div className="account-heading"><span className="account-icon"><UserRound size={25}/></span><h1>{user?"My account":mode==="register"?"Create your account":mode==="reset"?"Reset your password":"Welcome back"}</h1><p>{user?"Manage your customer profile.":mode==="register"?"Join the RD Handicrafts family.":mode==="reset"?"We'll email you a password reset link.":"Sign in to your RD Handicrafts account."}</p></div>
        {loading?<p role="status">Loading your account…</p>:user?<div className="account-profile">
          <div className="account-profile-info"><UserRound size={23}/><div><strong>{user.displayName||"Customer"}</strong><p>{user.email}</p></div></div>
          {!verified&&<div className="account-notice">Please verify your email address. <button className="account-link" type="button" disabled={busy} onClick={verify}>Check / resend verification</button></div>}
          {verified&&<div className="account-verified"><ShieldCheck size={17}/> Email verified</div>}
          <Link className="account-tile" href="/collections/wishlist"><Heart size={21}/><span><strong>Wishlist</strong><small>Browse items saved on this device</small></span></Link>
          <a className="account-tile" href="https://wa.me/918932071373" target="_blank" rel="noreferrer"><Package size={21}/><span><strong>Order assistance</strong><small>Contact us on WhatsApp</small></span></a>
          <button className="account-secondary" type="button" disabled={busy} onClick={logout}><LogOut size={17}/> Sign out</button>
        </div>:<>
          {!configured&&<div className="account-notice" role="status">Preview only — customer login will be available after secure authentication is connected. Please do not enter any credentials.</div>}
          {mode!=="reset"&&<div className="account-tabs" aria-label="Account options"><button className={mode==="login"?"active":""} onClick={()=>switchMode("login")} type="button">Sign in</button><button className={mode==="register"?"active":""} onClick={()=>switchMode("register")} type="button">Register</button></div>}
          <form className="account-form" onSubmit={submit}>
            {mode==="register"&&<label>Full name<input autoComplete="name" value={name} required maxLength={80} disabled={disabled} onChange={e=>setName(e.target.value)}/></label>}
            <label>Email address<input type="email" value={email} required autoComplete="email" disabled={disabled} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
            {mode!=="reset"&&<label>Password<div className="account-password"><input type={show?"text":"password"} required minLength={mode==="register"?8:undefined} autoComplete={mode==="register"?"new-password":"current-password"} value={password} disabled={disabled} onChange={e=>setPassword(e.target.value)}/><button type="button" disabled={disabled} aria-label={show?"Hide password":"Show password"} onClick={()=>setShow(!show)}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>}
            {mode==="register"&&<label>Confirm password<input type={show?"text":"password"} required minLength={8} autoComplete="new-password" value={confirm} disabled={disabled} onChange={e=>setConfirm(e.target.value)}/></label>}
            {mode==="login"&&<button className="account-link account-forgot" type="button" onClick={()=>switchMode("reset")}>Forgot password?</button>}
            <button className="account-primary" type="submit" disabled={disabled}>{busy?"Please wait…":mode==="register"?"Create account":mode==="reset"?"Send reset link":"Sign in"}</button>
          </form>
          {mode==="reset"?<button className="account-link" type="button" onClick={()=>switchMode("login")}>Back to sign in</button>:<><div className="account-divider"><span>or</span></div><button className="account-secondary" type="button" disabled={disabled} onClick={google}><span className="account-google" aria-hidden="true">G</span> Continue with Google</button></>}
        </>}
        {error&&<p className="account-error" role="alert">{error}</p>}{notice&&<p className="account-notice" role="status">{notice}</p>}
        <p className="account-help"><Mail size={15}/> Need help? <a href="https://wa.me/918932071373" target="_blank" rel="noreferrer">Contact us</a></p>
      </div>
    </section>
  </main>;
}
