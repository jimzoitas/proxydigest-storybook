import{j as t,r as v}from"./iframe-Bh2O1w89.js";import{F as B,a as R,b as j}from"./FolderGrid-Cq5Ws1Y_.js";import{B as E}from"./button-BO_qNTH3.js";import{C as P}from"./copy-BshAlyXV.js";import{C as y}from"./checkbox-BW3bWaTM.js";import{T as F}from"./text-Bnwuscsq.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./file-text-CXsYD65h.js";import"./createLucideIcon-CgQKyCtd.js";import"./file-spreadsheet-JwSArrlG.js";import"./file-Bytfab4s.js";import"./icon-CRyPgDuX.js";import"./cn-M6QGW1UD.js";import"./toggle-group-CcDAhvQ6.js";import"./toggle-Dtct2CEb.js";import"./Toggle-Cx1XUJvA.js";import"./useControlled-CW5y6WsV.js";import"./useBaseUiId-CWj62lck.js";import"./reason-parts-BD20FX2d.js";import"./useIsoLayoutEffect-Dnb_L8lt.js";import"./useRenderElement-Dnvfbt_9.js";import"./useButton-BuKQ89sR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-B__6TviG.js";import"./useCompositeItem-BgDzAufu.js";import"./useCompositeListItem-BnyAPrrL.js";/* empty css                     */import"./ToggleGroup-un5r3Wk6.js";import"./CompositeRoot-DHLHyVJq.js";import"./CompositeList-FzQLvtxh.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DT8lMqOG.js";import"./ToolbarRootContext-n0oyml1Y.js";import"./list-D1hNa-Ht.js";import"./layout-grid-SFbAXg99.js";import"./arrow-up-DIJowfYM.js";import"./arrow-down-ZlYaN7qS.js";import"./arrow-up-down-CdnUz9U2.js";import"./folder-C37o6XcB.js";import"./indicator-DLBIv_z7.js";import"./Button-Dhdi1ZYP.js";import"./loader-circle-Qoqb8Kgv.js";/* empty css                 */import"./minus-Q_Oej8jI.js";import"./check-Dh8aGcdj.js";import"./CheckboxIndicator-Bt6g6RRm.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-KwFcTbld.js";import"./FieldItemContext-Cv1jeVx3.js";import"./useAriaLabelledBy-CTvUdB-7.js";import"./useValueChanged-BjnZnRMI.js";import"./useOpenChangeComplete-B4XpsXg-.js";import"./index-CFZp5eYp.js";import"./index-CsIYo0l3.js";import"./useAnimationFrame-DYP9xRPL.js";import"./useOnMount-1PPtN531.js";import"./useTransitionStatus-DFxLnNGS.js";import"./useRender-fg4K0sho.js";const{expect:r,userEvent:p,within:O}=__STORYBOOK_MODULE_TEST__,C=["Product brief.pdf","Oats.jpg","Label.jpeg","Pilot costs.xlsx","Archive.xls","Trial results.csv","Front label.png","Instructions.txt","Readme.md","Batch.fixture"],L=[{id:"name",label:"Name"},{id:"tags",label:"Tags"},{id:"size",label:"Size"}],_=[{id:"specs",name:"Specifications",kind:"folder"},{id:"photos",name:"Product photos",kind:"folder"},...C.slice(0,4).map((e,o)=>({id:e,name:e,kind:"file",metadata:"Pilot brief",cells:{tags:"Pilot",size:["92 KB","1.3 MB","860 KB","34 KB"][o]}}))];function M({view:e,density:o,columns:i,entries:s,label:a}){const[f,b]=v.useState(e),[h,c]=v.useState(""),[x,k]=v.useState("ascending"),S=i?[...s].sort((n,T)=>{const w=n.name.localeCompare(T.name);return x==="ascending"?w:-w}):s;return t.jsxs(t.Fragment,{children:[t.jsx(j,{value:f,onValueChange:b}),t.jsx(B,{view:f,density:o,label:a,selectAll:i&&t.jsx(y,{"aria-label":"Select all files"}),columns:i?.map(n=>n.id==="name"?{...n,sortDirection:x,onSort:()=>k(x==="ascending"?"descending":"ascending")}:n),entries:S.map(n=>({...n,selection:i&&n.kind==="file"?t.jsx(y,{"aria-label":`Select ${n.name}`}):void 0,onOpen:()=>c(`Opened ${n.name}`),actions:t.jsx(E,{size:"xxsmall",emphasis:"ghost",iconOnly:!0,"aria-label":`Copy ${n.name}`,onClick:()=>c(`Copied ${n.name}`),children:t.jsx(P,{})})}))}),t.jsx(F,{role:"status",variant:"caption",tone:"muted",children:h})]})}const Ue={title:"Components/Data Display/Folder Grid",component:B,tags:["autodocs"],args:{label:"Project files",view:"grid",density:"default",entries:_},argTypes:{view:{control:"inline-radio",options:["list","grid"]},density:{control:"inline-radio",options:["default","compact"]},entries:{control:!1}},render:e=>t.jsx(M,{...e},e.view),parameters:{docs:{description:{component:"Browse folders and files as compact rows, named table columns or responsive tiles. The host supplies entries in their sort order, optional previews, selection and independent actions. The controlled view toggle preserves selection and navigation in the host."}}}},m={},l={},d={args:{view:"list",density:"compact"}},u={args:{view:"list",columns:L},play:async({canvasElement:e})=>{const o=O(e);await r(o.getByRole("columnheader",{name:"Size"})).toBeVisible();const i=o.getByRole("checkbox",{name:"Select Product brief.pdf"}),s=o.getByRole("button",{name:"Product brief.pdf"}),a=b=>{const{top:h,height:c}=b.getBoundingClientRect();return h+c/2};await r(Math.abs(a(i)-a(s))).toBeLessThan(.51),await p.click(i),await r(i).toBeChecked(),await r(Math.abs(a(i)-a(s))).toBeLessThan(.51),await p.click(o.getByRole("button",{name:"Grid"})),await p.click(o.getByRole("button",{name:"Copy Product brief.pdf"})),await r(o.getByRole("status")).toHaveTextContent("Copied Product brief.pdf"),o.getByRole("button",{name:"Specifications"}).focus(),await p.keyboard("{Enter}"),await r(o.getByRole("status")).toHaveTextContent("Opened Specifications")}},g={render:()=>t.jsx("ul",{children:[...C,"Unclassified"].map(e=>t.jsxs("li",{children:[t.jsx(R,{name:e})," ",e]},e))})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    view: "list",
    density: "compact"
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
    const checkbox = canvas.getByRole("checkbox", {
      name: "Select Product brief.pdf"
    });
    const file = canvas.getByRole("button", {
      name: "Product brief.pdf"
    });
    const centerY = (element: HTMLElement) => {
      const {
        top,
        height
      } = element.getBoundingClientRect();
      return top + height / 2;
    };
    await expect(Math.abs(centerY(checkbox) - centerY(file))).toBeLessThan(0.51);
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();
    await expect(Math.abs(centerY(checkbox) - centerY(file))).toBeLessThan(0.51);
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
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <ul>
      {[...files, "Unclassified"].map(name => <li key={name}>
          <FileTypeIcon name={name} /> {name}
        </li>)}
    </ul>
}`,...g.parameters?.docs?.source}}};const Ne=["Playground","Anatomy","CompactList","DocumentColumns","FileFormats"];export{l as Anatomy,d as CompactList,u as DocumentColumns,g as FileFormats,m as Playground,Ne as __namedExportsOrder,Ue as default};
