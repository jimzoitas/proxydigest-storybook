import{j as e}from"./iframe-CW8N-ZDm.js";import{A as s,a as g,b as n,c as a,d as p,e as c,f as d,g as r}from"./alert-dialog-BTje8ugq.js";import{B as l}from"./button-Dzf4Gl-D.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-CA0Fxg3a.js";import"./DialogTrigger-C95unBBQ.js";import"./useIsoLayoutEffect-CR0RURkk.js";import"./useRenderElement-BJKRzlYf.js";import"./useOpenInteractionType-Cv3tsY4x.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DXq4-qQ9.js";import"./useOnMount-C6NUBQeL.js";import"./useAnimationFrame-Dky7cEq1.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-C-A2caCO.js";import"./index-CXoLH3X3.js";import"./index-D7x_xPnY.js";import"./reason-parts-Cg-S9_s3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Ge6leiZY.js";import"./with-selector-C95GG46C.js";import"./useValueAsRef-DaIpz7dg.js";import"./FloatingRootStore-COmg76_y.js";import"./useOpenChangeComplete-Pw57b6t0.js";import"./useTransitionStatus-BXIBLmGE.js";import"./useValueChanged-B3VxAVkT.js";import"./store-BRRSGkP8.js";import"./useButton-D5jCTVYw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-wGG5l8Ls.js";import"./composite-DrRmP47D.js";import"./inertValue-Cd50due_.js";import"./usePopupHandleStore-BqqJcEqo.js";import"./loader-circle-Dsfehicr.js";import"./createLucideIcon-DDD8KkRr.js";import"./sparkle-DmtBU5Lz.js";import"./plus-CPfvETN1.js";import"./sparkles-DZxB7Jni.js";import"./indicator-C78b1rpa.js";import"./Button-DJlac4K2.js";const ne={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},t={render:({title:D,description:m})=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(l,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:D}),e.jsx(c,{children:m})]}),e.jsx(d,{children:e.jsx(r,{render:e.jsx(l,{}),children:"Keep editing"})})]})]})},i={render:()=>e.jsx(s,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Delete recipe?"}),e.jsx(c,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(r,{render:e.jsx(l,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(r,{render:e.jsx(l,{intent:"destructive"}),children:"Delete"})]})]})})},o={render:()=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{children:"Review price"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Use this price?"}),e.jsxs(c,{stack:!0,children:[e.jsx("p",{children:"Supplier A costs €3.10 per kg."}),e.jsx("p",{children:"The total cost will update for this recipe."})]})]}),e.jsxs(d,{children:[e.jsx(r,{children:"Cancel"}),e.jsx(r,{children:"Use price"})]})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <AlertDialog defaultOpen>
      <AlertDialogTrigger>Review price</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Use this price?</AlertDialogTitle>
          <AlertDialogDescription stack>
            <p>Supplier A costs €3.10 per kg.</p>
            <p>The total cost will update for this recipe.</p>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose>Cancel</AlertDialogClose>
          <AlertDialogClose>Use price</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
}`,...o.parameters?.docs?.source}}};const ae=["Playground","Destructive","StackedDescription"];export{i as Destructive,t as Playground,o as StackedDescription,ae as __namedExportsOrder,ne as default};
