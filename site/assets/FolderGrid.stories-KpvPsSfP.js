import{j as t,r as v}from"./iframe-D4wypHJ6.js";import{F as B,a as R,b as j}from"./FolderGrid-CaJ008sh.js";import{B as E}from"./button-PcKZZ-eq.js";import{C as P}from"./copy-BuFPtbjZ.js";import{C as y}from"./checkbox-RY0FJ8B7.js";import{T as F}from"./text-JEUVdnE_.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./file-text-BFXNiAXG.js";import"./createLucideIcon-CgbRoxkD.js";import"./file-spreadsheet-Dnev-Ors.js";import"./file-DwRbwhLp.js";import"./icon-MJNrO9UC.js";import"./cn-M6QGW1UD.js";import"./toggle-group-DATZXMe3.js";import"./toggle-BaaKdazZ.js";import"./Toggle-DS-w1cfB.js";import"./useControlled-ObWIWxtg.js";import"./useBaseUiId-PGIT4f3H.js";import"./reason-parts-CvUKBuVG.js";import"./useIsoLayoutEffect-xuSdYMOu.js";import"./useRenderElement-DkSZA_VI.js";import"./useButton-93xT5wkQ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-BoPABKR_.js";import"./useCompositeItem-D94hcwGm.js";import"./useCompositeListItem-ak5LgBqH.js";/* empty css                     */import"./ToggleGroup-DGjgHr9g.js";import"./CompositeRoot-CEn8YQi_.js";import"./CompositeList-x-ucRO4p.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BjtbnZL7.js";import"./ToolbarRootContext-tFqMCZ9f.js";import"./list-_GYBRriE.js";import"./layout-grid-z14Zw3d9.js";import"./arrow-up-Ev4WRqH0.js";import"./arrow-down-BqJb40mP.js";import"./arrow-up-down-DAMFF3IG.js";import"./folder-VCvvbaGJ.js";import"./indicator-CZdT2Fhw.js";import"./Button-Cm583iUN.js";import"./loader-circle-B21YgVmE.js";/* empty css                 */import"./minus-DuldC3Ll.js";import"./check-B5VOXq6t.js";import"./CheckboxIndicator-BkmmnmQ1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-C_5qyDOj.js";import"./FieldItemContext-C6oYc4K4.js";import"./useAriaLabelledBy-ag-OpAlq.js";import"./useValueChanged-Dm6jjCCs.js";import"./useOpenChangeComplete-BXkpgCRj.js";import"./index-BrPsrRZX.js";import"./index-Bj56nrCu.js";import"./useAnimationFrame-D9m7YVkp.js";import"./useOnMount-BYiJwIWV.js";import"./useTransitionStatus-COxHqkq2.js";import"./useRender-BFEP4oiO.js";const{expect:r,userEvent:p,within:O}=__STORYBOOK_MODULE_TEST__,C=["Product brief.pdf","Oats.jpg","Label.jpeg","Pilot costs.xlsx","Archive.xls","Trial results.csv","Front label.png","Instructions.txt","Readme.md","Batch.fixture"],L=[{id:"name",label:"Name"},{id:"tags",label:"Tags"},{id:"size",label:"Size"}],_=[{id:"specs",name:"Specifications",kind:"folder"},{id:"photos",name:"Product photos",kind:"folder"},...C.slice(0,4).map((e,o)=>({id:e,name:e,kind:"file",metadata:"Pilot brief",cells:{tags:"Pilot",size:["92 KB","1.3 MB","860 KB","34 KB"][o]}}))];function M({view:e,density:o,columns:i,entries:s,label:a}){const[f,b]=v.useState(e),[h,c]=v.useState(""),[x,k]=v.useState("ascending"),S=i?[...s].sort((n,T)=>{const w=n.name.localeCompare(T.name);return x==="ascending"?w:-w}):s;return t.jsxs(t.Fragment,{children:[t.jsx(j,{value:f,onValueChange:b}),t.jsx(B,{view:f,density:o,label:a,selectAll:i&&t.jsx(y,{"aria-label":"Select all files"}),columns:i?.map(n=>n.id==="name"?{...n,sortDirection:x,onSort:()=>k(x==="ascending"?"descending":"ascending")}:n),entries:S.map(n=>({...n,selection:i&&n.kind==="file"?t.jsx(y,{"aria-label":`Select ${n.name}`}):void 0,onOpen:()=>c(`Opened ${n.name}`),actions:t.jsx(E,{size:"xxsmall",emphasis:"ghost",iconOnly:!0,"aria-label":`Copy ${n.name}`,onClick:()=>c(`Copied ${n.name}`),children:t.jsx(P,{})})}))}),t.jsx(F,{role:"status",variant:"caption",tone:"muted",children:h})]})}const Ue={title:"Components/Data Display/Folder Grid",component:B,tags:["autodocs"],args:{label:"Project files",view:"grid",density:"default",entries:_},argTypes:{view:{control:"inline-radio",options:["list","grid"]},density:{control:"inline-radio",options:["default","compact"]},entries:{control:!1}},render:e=>t.jsx(M,{...e},e.view),parameters:{docs:{description:{component:"Browse folders and files as compact rows, named table columns or responsive tiles. The host supplies entries in their sort order, optional previews, selection and independent actions. The controlled view toggle preserves selection and navigation in the host."}}}},m={},l={},d={args:{view:"list",density:"compact"}},u={args:{view:"list",columns:L},play:async({canvasElement:e})=>{const o=O(e);await r(o.getByRole("columnheader",{name:"Size"})).toBeVisible();const i=o.getByRole("checkbox",{name:"Select Product brief.pdf"}),s=o.getByRole("button",{name:"Product brief.pdf"}),a=b=>{const{top:h,height:c}=b.getBoundingClientRect();return h+c/2};await r(Math.abs(a(i)-a(s))).toBeLessThan(.51),await p.click(i),await r(i).toBeChecked(),await r(Math.abs(a(i)-a(s))).toBeLessThan(.51),await p.click(o.getByRole("button",{name:"Grid"})),await p.click(o.getByRole("button",{name:"Copy Product brief.pdf"})),await r(o.getByRole("status")).toHaveTextContent("Copied Product brief.pdf"),o.getByRole("button",{name:"Specifications"}).focus(),await p.keyboard("{Enter}"),await r(o.getByRole("status")).toHaveTextContent("Opened Specifications")}},g={render:()=>t.jsx("ul",{children:[...C,"Unclassified"].map(e=>t.jsxs("li",{children:[t.jsx(R,{name:e})," ",e]},e))})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
