import{j as e}from"./iframe-C9cf-w0u.js";import{a as d,b as x,c as m,d as l,e as c,f as h,g as S,h as u}from"./sheet-CIS_gOsl.js";import{B as a}from"./button-Dtq7eBGb.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-5zXHu5Rg.js";import"./createLucideIcon-DY0u1_Rk.js";import"./DialogRoot-i9Ofrv59.js";import"./ReactStore-B-XB5TZ-.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B9khEa39.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./useRenderElement-Zvaqxior.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./DialogTrigger-C7a0JBeC.js";import"./useOpenInteractionType-CuYylkTt.js";import"./useTimeout-p4W3nE0m.js";import"./useOnMount-Doidugi8.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useValueAsRef-BvJk970x.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./useValueChanged-CNNkQZ8d.js";import"./store-G_Cd1I7x.js";import"./useButton-PoXV5sUx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CIt-yzM5.js";import"./composite-DrRmP47D.js";import"./inertValue-sY_AGGYa.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./indicator-D55vlbhT.js";import"./Button-CLdYgmad.js";import"./loader-circle-CRSTQx_I.js";const de={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","title","description"]}},args:{side:"right",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},description:{control:"text"}}},t={render:({side:p,title:r,description:g})=>e.jsxs(d,{defaultOpen:!0,children:[e.jsx(x,{render:e.jsx(a,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(m,{side:p,closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:r}),e.jsx(h,{children:g})]}),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Done"})})]})]})},o={...t,args:{side:"top"}},s={...t,args:{side:"bottom"}},n={...t,args:{side:"left"}},i={render:()=>e.jsx(d,{defaultOpen:!0,children:e.jsxs(m,{closeLabel:"Close",children:[e.jsxs(l,{children:[e.jsx(c,{children:"Release notes"}),e.jsx(h,{children:"Scroll to read everything."})]}),Array.from({length:30},(p,r)=>e.jsxs("p",{children:["Item ",r+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},r)),e.jsx(S,{children:e.jsx(u,{render:e.jsx(a,{}),children:"Close"})})]})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: ({
    side,
    title,
    description
  }) => <Sheet defaultOpen>
      <SheetTrigger render={<Button emphasis="secondary" />}>
        Open sheet
      </SheetTrigger>
      <SheetContent side={side} closeLabel="Close">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button />}>Done</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "top"
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "bottom"
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "left"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <Sheet defaultOpen>
      <SheetContent closeLabel="Close">
        <SheetHeader>
          <SheetTitle>Release notes</SheetTitle>
          <SheetDescription>Scroll to read everything.</SheetDescription>
        </SheetHeader>
        {Array.from({
        length: 30
      }, (_, i) => <p key={i}>
            Item {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit, sed do eiusmod tempor incididunt ut labore.
          </p>)}
        <SheetFooter>
          <SheetClose render={<Button />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
}`,...i.parameters?.docs?.source}}};const me=["Playground","Top","Bottom","Left","LongContent"];export{s as Bottom,n as Left,i as LongContent,t as Playground,o as Top,me as __namedExportsOrder,de as default};
