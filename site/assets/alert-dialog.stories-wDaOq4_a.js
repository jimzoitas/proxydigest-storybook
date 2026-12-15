import{j as e}from"./iframe-C9cf-w0u.js";import{A as l,a as g,b as n,c as s,d as a,e as p,f as d,g as o}from"./alert-dialog-1bYXMcHR.js";import{B as i}from"./button-Dtq7eBGb.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-D_UVcgXM.js";import"./DialogTrigger-C7a0JBeC.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./useRenderElement-Zvaqxior.js";import"./useOpenInteractionType-CuYylkTt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-p4W3nE0m.js";import"./useOnMount-Doidugi8.js";import"./useAnimationFrame-CfKrdLZm.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-B-XB5TZ-.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./reason-parts-B9khEa39.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./useValueAsRef-BvJk970x.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./useValueChanged-CNNkQZ8d.js";import"./store-G_Cd1I7x.js";import"./useButton-PoXV5sUx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CIt-yzM5.js";import"./composite-DrRmP47D.js";import"./inertValue-sY_AGGYa.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./indicator-D55vlbhT.js";import"./Button-CLdYgmad.js";import"./loader-circle-CRSTQx_I.js";import"./createLucideIcon-DY0u1_Rk.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},r={render:({title:c,description:m})=>e.jsxs(l,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:c}),e.jsx(p,{children:m})]}),e.jsx(d,{children:e.jsx(o,{render:e.jsx(i,{}),children:"Keep editing"})})]})]})},t={render:()=>e.jsx(l,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(s,{children:[e.jsx(a,{children:"Delete recipe?"}),e.jsx(p,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(o,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(o,{render:e.jsx(i,{intent:"destructive"}),children:"Delete"})]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
