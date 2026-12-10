import{j as t,r as m}from"./iframe-DWzZ4I_g.js";import{F as y,a as T,b as R}from"./FolderGrid-CtkiCNNn.js";import{B as k}from"./button-C7GzWyVC.js";import{C as E}from"./copy-BEe_F8OW.js";import{T as F}from"./text-Dz0A9rvJ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./file-text-D7cRknb3.js";import"./createLucideIcon-p_oPl-K8.js";import"./file-spreadsheet-DcFGS4OP.js";import"./file-pJDVV0Js.js";import"./icon-CHyDNoYv.js";import"./cn-M6QGW1UD.js";import"./toggle-group-5ovfkkIc.js";import"./toggle-COiYOYQy.js";import"./Toggle-BJfyoDKi.js";import"./useControlled-BXWDzwHI.js";import"./useBaseUiId-RPHXpUwV.js";import"./reason-parts-CXrP1_x9.js";import"./useIsoLayoutEffect-CoQc9rfd.js";import"./useRenderElement-CHssZ2En.js";import"./useButton-C6I8kZEB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-BUjlLK5B.js";import"./useCompositeItem-BPqS30dP.js";import"./useCompositeListItem-OexessIL.js";/* empty css                     */import"./ToggleGroup-Bo3cshvS.js";import"./CompositeRoot-B2oxFHGm.js";import"./CompositeList-CjD4kZ-A.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BWvz-n7d.js";import"./ToolbarRootContext-MfiueBjo.js";import"./list-C_9QhOcX.js";import"./layout-grid-DvdzrFvc.js";import"./arrow-up-BoD9jj63.js";import"./arrow-down-DndPpECo.js";import"./arrow-up-down-6k4eFd0Q.js";import"./folder-Ca-DdqWb.js";import"./indicator-CKvTuKEn.js";import"./Button-6AegdEvg.js";import"./loader-circle-CYt_H1YW.js";import"./useRender-pG1sNiad.js";const{expect:d,userEvent:u,within:P}=__STORYBOOK_MODULE_TEST__,b=["Product brief.pdf","Oats.jpg","Label.jpeg","Pilot costs.xlsx","Archive.xls","Trial results.csv","Front label.png","Instructions.txt","Readme.md","Batch.fixture"],O=[{id:"name",label:"Name"},{id:"tags",label:"Tags"},{id:"size",label:"Size"}],_=[{id:"specs",name:"Specifications",kind:"folder"},{id:"photos",name:"Product photos",kind:"folder"},...b.slice(0,4).map((e,i)=>({id:e,name:e,kind:"file",metadata:"Pilot brief",cells:{tags:"Pilot",size:["92 KB","1.3 MB","860 KB","34 KB"][i]}}))];function z({view:e,density:i,columns:a,entries:g,label:w}){const[f,h]=m.useState(e),[B,v]=m.useState(""),[l,S]=m.useState("ascending"),C=a?[...g].sort((o,j)=>{const x=o.name.localeCompare(j.name);return l==="ascending"?x:-x}):g;return t.jsxs(t.Fragment,{children:[t.jsx(R,{value:f,onValueChange:h}),t.jsx(y,{view:f,density:i,label:w,selectAll:a&&t.jsx("input",{type:"checkbox","aria-label":"Select all files"}),columns:a?.map(o=>o.id==="name"?{...o,sortDirection:l,onSort:()=>S(l==="ascending"?"descending":"ascending")}:o),entries:C.map(o=>({...o,selection:a&&o.kind==="file"?t.jsx("input",{type:"checkbox","aria-label":`Select ${o.name}`}):void 0,onOpen:()=>v(`Opened ${o.name}`),actions:t.jsx(k,{size:"xxsmall",emphasis:"ghost",iconOnly:!0,"aria-label":`Copy ${o.name}`,onClick:()=>v(`Copied ${o.name}`),children:t.jsx(E,{})})}))}),t.jsx(F,{role:"status",variant:"caption",tone:"muted",children:B})]})}const Ee={title:"Components/Data Display/Folder Grid",component:y,tags:["autodocs"],args:{label:"Project files",view:"grid",density:"default",entries:_},argTypes:{view:{control:"inline-radio",options:["list","grid"]},density:{control:"inline-radio",options:["default","compact"]},entries:{control:!1}},render:e=>t.jsx(z,{...e},e.view),parameters:{docs:{description:{component:"Browse folders and files as compact rows, named table columns or responsive tiles. The host supplies entries in their sort order, optional previews, selection and independent actions. The controlled view toggle preserves selection and navigation in the host."}}}},s={},n={},r={args:{view:"list",density:"compact"}},c={args:{view:"list",columns:O},play:async({canvasElement:e})=>{const i=P(e);await d(i.getByRole("columnheader",{name:"Size"})).toBeVisible(),await u.click(i.getByRole("button",{name:"Grid"})),await u.click(i.getByRole("button",{name:"Copy Product brief.pdf"})),await d(i.getByRole("status")).toHaveTextContent("Copied Product brief.pdf"),i.getByRole("button",{name:"Specifications"}).focus(),await u.keyboard("{Enter}"),await d(i.getByRole("status")).toHaveTextContent("Opened Specifications")}},p={render:()=>t.jsx("ul",{children:[...b,"Unclassified"].map(e=>t.jsxs("li",{children:[t.jsx(T,{name:e})," ",e]},e))})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    view: "list",
    density: "compact"
  }
}`,...r.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    view: "list",
    columns
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("columnheader", {
      name: "Size"
    })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Grid"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Copy Product brief.pdf"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Copied Product brief.pdf");
    const open = canvas.getByRole("button", {
      name: "Specifications"
    });
    open.focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("Opened Specifications");
  }
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <ul>
      {[...files, "Unclassified"].map(name => <li key={name}>
          <FileTypeIcon name={name} /> {name}
        </li>)}
    </ul>
}`,...p.parameters?.docs?.source}}};const Fe=["Playground","Anatomy","CompactList","DocumentColumns","FileFormats"];export{n as Anatomy,r as CompactList,c as DocumentColumns,p as FileFormats,s as Playground,Fe as __namedExportsOrder,Ee as default};
