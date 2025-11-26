import React from 'react'
import SidenavTitle from './SidenavTitle';

const Sidenav = () => {
  return (
    <div className="px-7 py-4">
      <SidenavTitle title="M" subTitle="enu" />
      <ul>
        <li className="sidenavLi">Blog Page</li>
        <li className="sidenavLi">Portfolio Page</li>
      </ul>
      <SidenavTitle title="P" subTitle="rojects" />
      <ul>
        <li className="sidenavLi">Web Development</li>
        <li className="sidenavLi">Uptimer 24/7 Server</li>
        <li className="sidenavLi">Discord Bot Music</li>
      </ul>
      <SidenavTitle title="L" subTitle="atest Posts" />
      <ul>
        <li className="sidenavLi">Website By Deniez Pratama</li>
        <li className="sidenavLi">Website By Deniez Pratama</li>
        <li className="sidenavLi">Website By Deniez Pratama</li>
        <li className="sidenavLi">Website By Deniez Pratama</li>
      </ul>
      <SidenavTitle title="R" subTitle="each Me" />
      <ul>
        <li className="sidenavLi">+62857-2321-9491</li>
        <li className="sidenavLi">deniezpratama09@gmail.com</li>
      </ul>
    </div>
  );
}

export default Sidenav