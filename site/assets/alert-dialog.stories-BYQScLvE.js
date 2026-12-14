import{j as e}from"./iframe-DjqVkIGm.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-BRhVaCwh.js";import{B as i}from"./button-Sz4JC6ae.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-u4w2BvNp.js";import"./DialogTrigger-lMnK61-h.js";import"./useIsoLayoutEffect-DeabOPtx.js";import"./useRenderElement-U_wjagRk.js";import"./useOpenInteractionType-YOybJBlw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-B4wAF9xm.js";import"./useOnMount-DHidAWzD.js";import"./useAnimationFrame-BpTrMx31.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CyrAO9ma.js";import"./index-DZECthBy.js";import"./index-Dwiwsi9P.js";import"./reason-parts-CRI5ejSJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cas6M3Af.js";import"./with-selector-BeQqAkkP.js";import"./useValueAsRef-CI0Rt5Hp.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DEW4EcX1.js";import"./useOpenChangeComplete-HnBiRmoV.js";import"./useTransitionStatus-CrKzSSHL.js";import"./useValueChanged-BQEGzuuh.js";import"./store-B0x9P7GC.js";import"./useButton-4NjYlnvQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B3pu0KQR.js";import"./composite-DrRmP47D.js";import"./inertValue-ik1_vw6T.js";import"./usePopupHandleStore-C7aqjlX8.js";import"./indicator-C7-uf1co.js";import"./Button-Defi7ezp.js";import"./loader-circle-DOjtDl9A.js";import"./createLucideIcon-DKsQdsZT.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
