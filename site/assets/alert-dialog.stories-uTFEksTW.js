import{j as e}from"./iframe-zfeMCeQO.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-CHLqmGf_.js";import{B as i}from"./button-BV_BQx7-.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-D_8ywFqf.js";import"./DialogTrigger-Bf1504C-.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./useRenderElement-B6WIWWUA.js";import"./useOpenInteractionType-r3akDqz5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DBmYEyHS.js";import"./useOnMount-CDOjrfi0.js";import"./useAnimationFrame-C2KrDMnx.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CINsi6-p.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./reason-parts-B5PhrFQh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./useValueAsRef-75i4NIWf.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./useValueChanged-Cgv0m62H.js";import"./store-D8pH9lMn.js";import"./useButton-CaWK90hu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-0ZuXUbBo.js";import"./composite-DrRmP47D.js";import"./inertValue-C3XFVP4-.js";import"./usePopupHandleStore-DNWHSuEt.js";import"./indicator-DXhMBGFZ.js";import"./Button-Ds7GrcJ-.js";import"./loader-circle-DIB4jhkl.js";import"./createLucideIcon-LTe-CWuo.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
