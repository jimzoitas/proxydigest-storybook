import{j as e}from"./iframe-AF4kJqu_.js";import{A as s,a as g,b as n,c as a,d as p,e as c,f as d,g as r}from"./alert-dialog-DWoKrPgq.js";import{B as l}from"./button-DK6CASOg.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-s0FXYrCS.js";import"./DialogTrigger-BOyUuHe_.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./useRenderElement-CePFMshw.js";import"./useOpenInteractionType-Ck5cYTnX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-cIPUXDOr.js";import"./useOnMount-BozFzCOn.js";import"./useAnimationFrame-Dok3afgw.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DTJ276Gr.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./reason-parts-DrmVkHel.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./useValueAsRef-BmRHuvwe.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./useTransitionStatus-B3tct9_w.js";import"./useValueChanged-D2tqD1QZ.js";import"./store-H3Yt2u8L.js";import"./useButton-CdyLbwzB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D0trDaS2.js";import"./composite-DrRmP47D.js";import"./inertValue-DzAA6vhM.js";import"./usePopupHandleStore-DFbUcDRj.js";import"./indicator-CNax5ZjU.js";import"./Button-C5SGN91Z.js";import"./loader-circle-JQaY29g6.js";import"./createLucideIcon-7ofEo0Wx.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},t={render:({title:D,description:m})=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(l,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:D}),e.jsx(c,{children:m})]}),e.jsx(d,{children:e.jsx(r,{render:e.jsx(l,{}),children:"Keep editing"})})]})]})},i={render:()=>e.jsx(s,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Delete recipe?"}),e.jsx(c,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(r,{render:e.jsx(l,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(r,{render:e.jsx(l,{intent:"destructive"}),children:"Delete"})]})]})})},o={render:()=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{children:"Review price"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Use this price?"}),e.jsxs(c,{stack:!0,children:[e.jsx("p",{children:"Supplier A costs €3.10 per kg."}),e.jsx("p",{children:"The total cost will update for this recipe."})]})]}),e.jsxs(d,{children:[e.jsx(r,{children:"Cancel"}),e.jsx(r,{children:"Use price"})]})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const le=["Playground","Destructive","StackedDescription"];export{i as Destructive,t as Playground,o as StackedDescription,le as __namedExportsOrder,oe as default};
