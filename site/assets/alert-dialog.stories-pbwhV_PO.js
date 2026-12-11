import{j as e}from"./iframe-BhTdOXay.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-CqEQc_HD.js";import{B as i}from"./button-D9kDrqgm.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-1ACQYfu4.js";import"./DialogTrigger-B-H74ObW.js";import"./useIsoLayoutEffect-C9zIA7pC.js";import"./useRenderElement-Bt62cZ9x.js";import"./useOpenInteractionType-DDMTQ3rG.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Z6fnq025.js";import"./useOnMount-DhxQIUvQ.js";import"./useAnimationFrame-Pw_rBXOU.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-Cw2VHcQt.js";import"./index-DzfwPJdV.js";import"./index-CMlDtfUH.js";import"./reason-parts-C80QYobX.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BVEqcn9x.js";import"./with-selector-DG45o2oZ.js";import"./useValueAsRef-CdE3VXAA.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Ck48OMQw.js";import"./useOpenChangeComplete-BRYPtP3k.js";import"./useTransitionStatus-DYy0cioq.js";import"./useValueChanged-DSZJ1gQS.js";import"./store-CNSgobkO.js";import"./useButton-Ca47kTRb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-EgZJ7mry.js";import"./composite-DrRmP47D.js";import"./inertValue-DlDoBd2B.js";import"./usePopupHandleStore-CSpJo-8r.js";import"./indicator-DZl4qCBY.js";import"./Button-DBTuoguq.js";import"./loader-circle-D6PdVabT.js";import"./createLucideIcon-CNLlmQGS.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
