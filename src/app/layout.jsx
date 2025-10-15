import "@/styles/global.scss";
import ReduxProvider from "@/store/ReduxProvider";
import { Navbar } from "@/components";
import CallOps from "./CallOps";

import path from 'path';
import dirTree from "directory-tree";
import { deepMap } from "@/scripts";

export const metadata = {
  title: "MD-preview",
  description: "",
};

export const dynamicParams = true;

export default async ({ children }) => {
  const dirOps = {
    exclude: new RegExp(['index.md'].join('|')),
    extensions: new RegExp('.md'),
    attributes: ['type', 'extension'],
    normalizePath: true,
  }
  const md_data = dirTree(path.join(process.cwd(), 'public/md'), dirOps);

  const processedData = deepMap(md_data.children, (item) => {
    return {
      ...item,
      route: "/" + item.path.split('md/').pop().split('.md').shift()
    };
  });

  const ops = {
    data: processedData
  };

  return (
    <html lang="ru">
      <body>
        <ReduxProvider>
          <div className="wrapper">
            <nav className="nav"><Navbar /></nav>
            <main className="main">{children}</main>
          </div>
          <CallOps {...ops} />
        </ReduxProvider>
      </body>
    </html>
  );
}
