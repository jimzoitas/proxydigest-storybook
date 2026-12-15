import{j as t}from"./iframe-Dy0HJEfK.js";import{S as i}from"./spinner-markup-DUwqrCit.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";function o({label:a}){return t.jsx("main",{className:"pf-workspace-loader",children:t.jsx(i,{size:"extra-large",label:a})})}o.__docgenInfo={description:"A single status that occupies the viewport until the workspace is ready.",methods:[],displayName:"WorkspaceLoader",props:{label:{required:!0,tsType:{name:"string"},description:"Announced by assistive technology while the workspace opens."}}};const{expect:n,within:c}=__STORYBOOK_MODULE_TEST__,y={title:"Design System Package/Layouts/Workspace Loader",component:o,parameters:{layout:"fullscreen"},args:{label:"Loading workspace"}},e={play:async({canvasElement:a,args:r})=>{const s=c(a);await n(s.getByRole("status",{name:r.label})).toBeVisible(),await n(s.queryByRole("navigation")).toBeNull()}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status", {
      name: args.label
    })).toBeVisible();
    await expect(canvas.queryByRole("navigation")).toBeNull();
  }
}`,...e.parameters?.docs?.source}}};const g=["Playground"];export{e as Playground,g as __namedExportsOrder,y as default};
