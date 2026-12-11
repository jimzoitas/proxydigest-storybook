import{j as e}from"./iframe-bx1BQzm6.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-xlOQB6U2.js";import{B as i}from"./button-Dte70y47.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-CwbjT2rE.js";import"./DialogTrigger-JtcYuEbf.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./useRenderElement-D0oljFZp.js";import"./useOpenInteractionType-DGlPU9KK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DYCiqA3v.js";import"./useOnMount-C6B4gTt3.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-I97tKfGM.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./reason-parts-Dnz53NAh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DFRUqh6P.js";import"./with-selector-CO1OmYH1.js";import"./useValueAsRef-CNz25wvN.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BzpfVwP3.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./useValueChanged-CQ-tgJpf.js";import"./store-Ccrvqmow.js";import"./useButton-Ba9Czrrh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BMeNzec2.js";import"./composite-DrRmP47D.js";import"./inertValue-D3Nmoc8f.js";import"./usePopupHandleStore-D8RzqS7n.js";import"./indicator-Drxyi4MV.js";import"./Button-Cba2JScv.js";import"./loader-circle-DmzFjDHV.js";import"./createLucideIcon-B-QvU1tI.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: ({
    title,
    description
  }) => <AlertDialog defaultOpen>
      <AlertDialogTrigger render={<Button emphasis="secondary" />}>
        Open alert
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button />}>Keep editing</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog defaultOpen>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete recipe?</AlertDialogTitle>
          <AlertDialogDescription>
            This removes the recipe and its versions. It can't be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </AlertDialogClose>
          <AlertDialogClose render={<Button intent="destructive" />}>
            Delete
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...t.parameters?.docs?.source}}};const le=["Playground","Destructive"];export{t as Destructive,r as Playground,le as __namedExportsOrder,oe as default};
