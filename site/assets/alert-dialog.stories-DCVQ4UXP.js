import{j as e}from"./iframe-XsTk5F-n.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-BFWw_-wI.js";import{B as i}from"./button-DC-Fzxtc.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DTrsEEZQ.js";import"./DialogTrigger-C01LFbLj.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./useRenderElement-BGum_07c.js";import"./useOpenInteractionType-BsiT_L9X.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BZgI-gHG.js";import"./useOnMount-CrP3Y-1O.js";import"./useAnimationFrame-Dxhq4hUK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BX2DiXwg.js";import"./index-3_0ffx3W.js";import"./index-CEK8MzIC.js";import"./reason-parts-B4Df-Ks3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-eOoa38Q3.js";import"./with-selector-Yb1uLbqL.js";import"./useValueAsRef-C7nh55wq.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cx7Mfkfm.js";import"./useOpenChangeComplete-QeLdDpzL.js";import"./useTransitionStatus-nXfd3m1d.js";import"./useValueChanged-BcGDfJJN.js";import"./store-Dg41Yprp.js";import"./useButton-BcCgx7BY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-SxLnJoyx.js";import"./composite-DrRmP47D.js";import"./inertValue-D27p_Oxp.js";import"./usePopupHandleStore-BhOop2ts.js";import"./indicator-ClBpgRyA.js";import"./Button-D8a-_KUM.js";import"./loader-circle-CB1YlFGL.js";import"./createLucideIcon-D1NMEdAH.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
