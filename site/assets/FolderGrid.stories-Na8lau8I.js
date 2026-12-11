import{j as t,r as v}from"./iframe-DYGtioNv.js";import{F as B,a as R,b as j}from"./FolderGrid-8-1Hl0VX.js";import{B as E}from"./button-Df2jT0fJ.js";import{C as P}from"./copy-oMNrNVyv.js";import{C as y}from"./checkbox-BpfxUKMu.js";import{T as F}from"./text-CkclscpC.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./file-text-DIxpyi1V.js";import"./createLucideIcon-B30igjAy.js";import"./file-spreadsheet-Dv2rrLoi.js";import"./file-BqfrqoZZ.js";import"./icon-ZeIAIOMe.js";import"./cn-M6QGW1UD.js";import"./toggle-group-DeFIy50e.js";import"./toggle-BQUg7tMq.js";import"./Toggle-D_vBONPb.js";import"./useControlled-CQKkEWc5.js";import"./useBaseUiId-NKF3W0KO.js";import"./reason-parts-DHJMwsQt.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./useRenderElement-DR3yhRnt.js";import"./useButton-CZC1Taps.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-D8s30gB4.js";import"./useCompositeItem-tvSeadZo.js";import"./useCompositeListItem-DCSq_mVc.js";/* empty css                     */import"./ToggleGroup-CIyhJq_D.js";import"./CompositeRoot-C4tXPjZ9.js";import"./CompositeList-CHeb6D-K.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-2P05GK62.js";import"./ToolbarRootContext-N-oV0ow1.js";import"./list-psVAlG4Y.js";import"./layout-grid-DEJvCZX4.js";import"./arrow-up-BSYDuIg9.js";import"./arrow-down-Dr8Xz1EI.js";import"./arrow-up-down-B4YWSWCS.js";import"./folder-DPY_f9xl.js";import"./indicator-C7QwPkG8.js";import"./Button-DJEJvCoY.js";import"./loader-circle-BjWcAAyD.js";/* empty css                 */import"./minus-Ckhh1_Wn.js";import"./check-Bvi6csq7.js";import"./CheckboxIndicator-CTqm9y_y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CrNVGihK.js";import"./FieldItemContext-ExN9mewh.js";import"./useAriaLabelledBy-BdU4LJoH.js";import"./useValueChanged-MzWuq7IR.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./useAnimationFrame-BSs2bGIB.js";import"./useOnMount-B-3VP2wt.js";import"./useTransitionStatus-D_J_jPTp.js";import"./useRender-BbLL4HO0.js";const{expect:r,userEvent:p,within:O}=__STORYBOOK_MODULE_TEST__,C=["Product brief.pdf","Oats.jpg","Label.jpeg","Pilot costs.xlsx","Archive.xls","Trial results.csv","Front label.png","Instructions.txt","Readme.md","Batch.fixture"],L=[{id:"name",label:"Name"},{id:"tags",label:"Tags"},{id:"size",label:"Size"}],_=[{id:"specs",name:"Specifications",kind:"folder"},{id:"photos",name:"Product photos",kind:"folder"},...C.slice(0,4).map((e,o)=>({id:e,name:e,kind:"file",metadata:"Pilot brief",cells:{tags:"Pilot",size:["92 KB","1.3 MB","860 KB","34 KB"][o]}}))];function M({view:e,density:o,columns:i,entries:s,label:a}){const[f,b]=v.useState(e),[h,c]=v.useState(""),[x,k]=v.useState("ascending"),S=i?[...s].sort((n,T)=>{const w=n.name.localeCompare(T.name);return x==="ascending"?w:-w}):s;return t.jsxs(t.Fragment,{children:[t.jsx(j,{value:f,onValueChange:b}),t.jsx(B,{view:f,density:o,label:a,selectAll:i&&t.jsx(y,{"aria-label":"Select all files"}),columns:i?.map(n=>n.id==="name"?{...n,sortDirection:x,onSort:()=>k(x==="ascending"?"descending":"ascending")}:n),entries:S.map(n=>({...n,selection:i&&n.kind==="file"?t.jsx(y,{"aria-label":`Select ${n.name}`}):void 0,onOpen:()=>c(`Opened ${n.name}`),actions:t.jsx(E,{size:"xxsmall",emphasis:"ghost",iconOnly:!0,"aria-label":`Copy ${n.name}`,onClick:()=>c(`Copied ${n.name}`),children:t.jsx(P,{})})}))}),t.jsx(F,{role:"status",variant:"caption",tone:"muted",children:h})]})}const Ue={title:"Components/Data Display/Folder Grid",component:B,tags:["autodocs"],args:{label:"Project files",view:"grid",density:"default",entries:_},argTypes:{view:{control:"inline-radio",options:["list","grid"]},density:{control:"inline-radio",options:["default","compact"]},entries:{control:!1}},render:e=>t.jsx(M,{...e},e.view),parameters:{docs:{description:{component:"Browse folders and files as compact rows, named table columns or responsive tiles. The host supplies entries in their sort order, optional previews, selection and independent actions. The controlled view toggle preserves selection and navigation in the host."}}}},m={},l={},d={args:{view:"list",density:"compact"}},u={args:{view:"list",columns:L},play:async({canvasElement:e})=>{const o=O(e);await r(o.getByRole("columnheader",{name:"Size"})).toBeVisible();const i=o.getByRole("checkbox",{name:"Select Product brief.pdf"}),s=o.getByRole("button",{name:"Product brief.pdf"}),a=b=>{const{top:h,height:c}=b.getBoundingClientRect();return h+c/2};await r(Math.abs(a(i)-a(s))).toBeLessThan(.51),await p.click(i),await r(i).toBeChecked(),await r(Math.abs(a(i)-a(s))).toBeLessThan(.51),await p.click(o.getByRole("button",{name:"Grid"})),await p.click(o.getByRole("button",{name:"Copy Product brief.pdf"})),await r(o.getByRole("status")).toHaveTextContent("Copied Product brief.pdf"),o.getByRole("button",{name:"Specifications"}).focus(),await p.keyboard("{Enter}"),await r(o.getByRole("status")).toHaveTextContent("Opened Specifications")}},g={render:()=>t.jsx("ul",{children:[...C,"Unclassified"].map(e=>t.jsxs("li",{children:[t.jsx(R,{name:e})," ",e]},e))})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
