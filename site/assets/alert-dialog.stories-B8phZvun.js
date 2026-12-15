import{j as e}from"./iframe-DqNC_tlw.js";import{A as s,a as g,b as n,c as a,d as p,e as c,f as d,g as r}from"./alert-dialog-DJA0H9fN.js";import{B as l}from"./button-C6CBDX5g.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-D8EyI2YM.js";import"./DialogTrigger-D8xxdJo2.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useRenderElement-CcpAQ9aQ.js";import"./useOpenInteractionType-BQ4yhFdB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-B-OZUzqg.js";import"./useOnMount-BqYqLAen.js";import"./useAnimationFrame-BIUgbLzP.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DJ-3Le2q.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./reason-parts-CM5T-c6A.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./useValueAsRef-DOFESRJM.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./useTransitionStatus-BUYQvmnA.js";import"./useValueChanged-CuUG9eYr.js";import"./store-Bk1Fh4_-.js";import"./useButton-BWIwkOKy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CuZkhRxE.js";import"./composite-DrRmP47D.js";import"./inertValue-HZvaOBeU.js";import"./usePopupHandleStore-Da_7loOc.js";import"./indicator-C5r7ykGP.js";import"./Button-BFJ4AWzm.js";import"./loader-circle-BeNSxssc.js";import"./createLucideIcon-BppfebZd.js";const le={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},t={render:({title:D,description:m})=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(l,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:D}),e.jsx(c,{children:m})]}),e.jsx(d,{children:e.jsx(r,{render:e.jsx(l,{}),children:"Keep editing"})})]})]})},i={render:()=>e.jsx(s,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Delete recipe?"}),e.jsx(c,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(r,{render:e.jsx(l,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(r,{render:e.jsx(l,{intent:"destructive"}),children:"Delete"})]})]})})},o={render:()=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{children:"Review price"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Use this price?"}),e.jsxs(c,{stack:!0,children:[e.jsx("p",{children:"Supplier A costs €3.10 per kg."}),e.jsx("p",{children:"The total cost will update for this recipe."})]})]}),e.jsxs(d,{children:[e.jsx(r,{children:"Cancel"}),e.jsx(r,{children:"Use price"})]})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const se=["Playground","Destructive","StackedDescription"];export{i as Destructive,t as Playground,o as StackedDescription,se as __namedExportsOrder,le as default};
