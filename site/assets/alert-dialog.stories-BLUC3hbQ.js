import{j as e}from"./iframe-CdpVN9wH.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-DzmUR0H9.js";import{B as i}from"./button-ogDzQ5SU.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DDDql9VW.js";import"./DialogTrigger-5bI4l79O.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./useRenderElement-DBh3SJYf.js";import"./useOpenInteractionType-DUm0Ygqz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C1EDdKq2.js";import"./useOnMount-wFzcsaiJ.js";import"./useAnimationFrame-B1dn9ajy.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CQ2Sutuq.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./reason-parts-DttQ9hEZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./useValueAsRef-BSIW5xxb.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useTransitionStatus-DHSE8NxT.js";import"./useValueChanged-Cz6Ylfos.js";import"./store-Cr95grbr.js";import"./useButton-Z0J-omoZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-C5fFcxg3.js";import"./composite-DrRmP47D.js";import"./inertValue-DnvTc3gj.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./indicator-D72TAh4m.js";import"./Button-BQz2HcXR.js";import"./loader-circle-CDW2E3ma.js";import"./createLucideIcon-Bx4kiNr9.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
