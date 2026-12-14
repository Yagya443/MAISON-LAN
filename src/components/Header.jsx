export default function Header() {
  return (
    <>
      <header id="hd"><a className="logo" href="#top">MAISON ÉLAN</a>
<nav className="dn" aria-label="Main"><button className="nl" id="cb" aria-expanded="false" aria-controls="mega">Collections</button><a className="nl" href="#pieces">New arrivals</a><a className="nl" href="#story">Our story</a><a className="nl" href="#craft">Craftsmanship</a><a className="nl" href="#journal">Journal</a></nav>
<div className="tools"><button className="ic" aria-label="Search" data-p="Search" data-m=""><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg></button><button className="ic" aria-label="Account" data-p="Account" data-m="Sign-in is not available yet."><svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1-7 13-7 14 0"/></svg></button><button className="ic" aria-label="Shopping bag" data-p="Shopping bag" data-m="Your bag is empty."><svg viewBox="0 0 24 24"><path d="M5.5 8.5h13l.8 12H4.7zM9 10V6.8a3 3 0 0 1 6 0V10"/></svg></button><button id="mb" aria-label="Open menu" aria-expanded="false" aria-controls="mm"><i></i><i></i></button></div>
<div id="mega"><div className="intro-m"><p>Three ways into the house.</p><a className="nl" href="#collections">View all collections</a></div>
<a className="mc c1" href="#collections"><span className="ph" data-i="1534030347209-467a5b0ad3e6" data-a="The Essentials"></span><b>The Essentials</b><small>Soft cloth, clean lines</small></a><a className="mc c2" href="#collections"><span className="ph" data-i="1768809248422-b5a82fef6b15" data-a="The Tailored Edit"></span><b>The Tailored Edit</b><small>Structure and length</small></a><a className="mc c3" href="#collections"><span className="ph" data-i="1782372159696-1c12a8d71ed2" data-a="The Outerwear Collection"></span><b>The Outerwear Collection</b><small>Layers for grey mornings</small></a></div></header>
    </>
  );
}
