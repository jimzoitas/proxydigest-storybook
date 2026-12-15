import{j as e}from"./iframe-DPQBYHbS.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-Cs1hgc-c.js";import{B as i}from"./button-BTi9cylI.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-fLtSFaM-.js";import"./DialogTrigger-CwZ43_mO.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useRenderElement-qZWeweWk.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CCs1BOoq.js";import"./useOnMount-BEW4WygX.js";import"./useAnimationFrame-wjsbGGwh.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-gcuiBSpP.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./reason-parts-DDHw2apc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./useValueAsRef-DyCRRm18.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./useTransitionStatus-CRt7gWQj.js";import"./useValueChanged-Cb_wXTrx.js";import"./store-D0vkS8d2.js";import"./useButton-MxsuoZcf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-rGMvcBCx.js";import"./composite-DrRmP47D.js";import"./inertValue-DwC0a_SH.js";import"./usePopupHandleStore-4SqmwM2W.js";import"./indicator-DTfOoyAA.js";import"./Button-0T4sRzOK.js";import"./loader-circle-C_pw7FGh.js";import"./createLucideIcon-C57e4lWF.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
