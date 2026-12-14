import{j as e}from"./iframe-LJEozY43.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-Dr2oPnEK.js";import{B as i}from"./button-BfBFGvo5.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-DFLLWLYd.js";import"./DialogTrigger-Bg_HJe6e.js";import"./useIsoLayoutEffect-E7CHOYlp.js";import"./useRenderElement-Co2KwXVL.js";import"./useOpenInteractionType-CwqusuH2.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BOe9QgIO.js";import"./useOnMount-CY5gKTBz.js";import"./useAnimationFrame-D5ZUIULg.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-3xhFi5CP.js";import"./index-BupiwI5b.js";import"./index-fxMz_jEA.js";import"./reason-parts-Dk1OIPUT.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-gPJEHsQv.js";import"./with-selector-BLsMEFPa.js";import"./useValueAsRef-BfEoZfqo.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BKPbHniG.js";import"./useOpenChangeComplete-DlzS8jFy.js";import"./useTransitionStatus-BMdrFcf-.js";import"./useValueChanged-lZxdCE1y.js";import"./store-D4tEbWxG.js";import"./useButton-CASrFK9P.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-qNGQFyYy.js";import"./composite-DrRmP47D.js";import"./inertValue-D4kbsgRb.js";import"./usePopupHandleStore-Ck5eYjaX.js";import"./indicator-B2R3HEd2.js";import"./Button-DUpvFOrb.js";import"./loader-circle-DRQQvWzG.js";import"./createLucideIcon-YTYhaGKu.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
