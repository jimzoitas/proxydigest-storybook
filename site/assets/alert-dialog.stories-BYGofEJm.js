import{j as e}from"./iframe-DWzZ4I_g.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-CLtjCJAr.js";import{B as i}from"./button-C7GzWyVC.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-F2kjg8lk.js";import"./DialogTrigger-HgvMEyU9.js";import"./useIsoLayoutEffect-CoQc9rfd.js";import"./useRenderElement-CHssZ2En.js";import"./useOpenInteractionType-HHkTeU8D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Dr-4oG-R.js";import"./useOnMount-CSpail8G.js";import"./useAnimationFrame-C_uysv3Z.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-D5ukkYcX.js";import"./index-B8l6i4nw.js";import"./index-BbXN1S5i.js";import"./reason-parts-CXrP1_x9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-dOdDJJNW.js";import"./with-selector-CCLe-CIc.js";import"./useValueAsRef-DCYdItJS.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DurlPAH5.js";import"./useOpenChangeComplete-Ccz5k5lT.js";import"./useTransitionStatus-Br2JpFie.js";import"./useValueChanged-CIb7zEIN.js";import"./store-Ca-V9kQ6.js";import"./useButton-C6I8kZEB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-RPHXpUwV.js";import"./composite-DrRmP47D.js";import"./inertValue-Cf0V5q71.js";import"./usePopupHandleStore-D6_Egb_U.js";import"./indicator-CKvTuKEn.js";import"./Button-6AegdEvg.js";import"./loader-circle-CYt_H1YW.js";import"./createLucideIcon-p_oPl-K8.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
