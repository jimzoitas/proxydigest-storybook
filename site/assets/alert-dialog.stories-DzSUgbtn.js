import{j as e}from"./iframe-BpFKmz7z.js";import{A as s,a as g,b as n,c as a,d as p,e as c,f as d,g as r}from"./alert-dialog-ia7lcec4.js";import{B as l}from"./button-BDCcxm07.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./AlertDialogTrigger-b8R9IlwC.js";import"./DialogTrigger-umfqBIgN.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useRenderElement-BMpKdsTn.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Ck53_DJh.js";import"./useOnMount-Mi5DRSMw.js";import"./useAnimationFrame-CvOhL4WE.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CA8wQtHp.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./reason-parts-BymtMScj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./useValueAsRef-DYOmnyV6.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./useTransitionStatus-BbSL-QeV.js";import"./useValueChanged-xSxq7zk2.js";import"./store-D2ezIuTN.js";import"./useButton-WPJiEmu4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CBfEQRG-.js";import"./composite-DrRmP47D.js";import"./inertValue-C2-LQu7N.js";import"./usePopupHandleStore-DIryhsKI.js";import"./indicator-0NHGkrsS.js";import"./Button-C5VpyF7Y.js";import"./loader-circle-CjRdXuYM.js";import"./createLucideIcon-BDbBdcHb.js";const oe={title:"Design System Package/AlertDialog",parameters:{layout:"fullscreen",controls:{include:["title","description"]}},args:{title:"Discard changes?",description:"Your edits will be lost if you leave now."},argTypes:{title:{control:"text"},description:{control:"text"}}},t={render:({title:D,description:m})=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{render:e.jsx(l,{emphasis:"secondary"}),children:"Open alert"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:D}),e.jsx(c,{children:m})]}),e.jsx(d,{children:e.jsx(r,{render:e.jsx(l,{}),children:"Keep editing"})})]})]})},i={render:()=>e.jsx(s,{defaultOpen:!0,children:e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Delete recipe?"}),e.jsx(c,{children:"This removes the recipe and its versions. It can't be undone."})]}),e.jsxs(d,{children:[e.jsx(r,{render:e.jsx(l,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(r,{render:e.jsx(l,{intent:"destructive"}),children:"Delete"})]})]})})},o={render:()=>e.jsxs(s,{defaultOpen:!0,children:[e.jsx(g,{children:"Review price"}),e.jsxs(n,{children:[e.jsxs(a,{children:[e.jsx(p,{children:"Use this price?"}),e.jsxs(c,{stack:!0,children:[e.jsx("p",{children:"Supplier A costs €3.10 per kg."}),e.jsx("p",{children:"The total cost will update for this recipe."})]})]}),e.jsxs(d,{children:[e.jsx(r,{children:"Cancel"}),e.jsx(r,{children:"Use price"})]})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
