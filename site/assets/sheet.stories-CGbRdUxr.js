import{j as e}from"./iframe-D6pewhp1.js";import{a as h,b as y,c as m,d as u,e as S,f as g,S as f,g as p,h as b}from"./sheet-Xa0jxps0.js";import{B as n}from"./button-2-iIuXNP.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-3MuzUk32.js";import"./createLucideIcon-BLzo1Hym.js";import"./DialogRoot-C-r947Z9.js";import"./ReactStore-Brbf8ahD.js";import"./index-XmN2S7Aq.js";import"./index-CPaHu1Xz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-NMiWu9N9.js";import"./useIsoLayoutEffect-Dfv8Abo3.js";import"./useRenderElement-BOkd_san.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DW3NF5eN.js";import"./with-selector-F1YhlwaN.js";import"./DialogTrigger-DXC1JnGA.js";import"./useOpenInteractionType-XK8dIsPW.js";import"./useTimeout-BxmVOsqb.js";import"./useOnMount-BInOW9NF.js";import"./useAnimationFrame-CMkhCmMp.js";import"./useValueAsRef-CB4powU5.js";import"./FloatingRootStore-By8YKxzb.js";import"./useOpenChangeComplete-CgIEjE1p.js";import"./useTransitionStatus-BXGxE9SN.js";import"./useValueChanged-ByDUdxQu.js";import"./store-DjIEf7AY.js";import"./useButton-BSnY28uM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-_w7Gpp03.js";import"./composite-DrRmP47D.js";import"./inertValue-Bss01lMJ.js";import"./usePopupHandleStore-vi-6DTNz.js";import"./indicator-BbVSYWf9.js";import"./Button-GXEbivW2.js";import"./loader-circle-BfTKLjxN.js";const he={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","layout","title","description"]}},args:{side:"right",layout:"default",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},layout:{control:"inline-radio",options:["default","sectioned"]},description:{control:"text"}}},r={render:({side:o,layout:t,title:c,description:x})=>e.jsxs(h,{defaultOpen:!0,children:[e.jsx(y,{render:e.jsx(n,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(m,{side:o,layout:t,closeLabel:"Close",children:[e.jsxs(u,{children:[e.jsx(S,{children:c}),e.jsx(g,{children:x})]}),t==="sectioned"?e.jsxs(f,{children:[e.jsx("p",{children:"Check the highlighted fields before exporting the label."}),e.jsx(p,{render:e.jsx(n,{size:"small"}),children:"Done"})]}):e.jsx(b,{children:e.jsx(p,{render:e.jsx(n,{}),children:"Done"})})]})]})},i={...r,args:{side:"top"}},a={...r,args:{side:"bottom"}},l={...r,args:{side:"left"}},d={render:()=>e.jsx(h,{defaultOpen:!0,children:e.jsxs(m,{closeLabel:"Close",children:[e.jsxs(u,{children:[e.jsx(S,{children:"Release notes"}),e.jsx(g,{children:"Scroll to read everything."})]}),Array.from({length:30},(o,t)=>e.jsxs("p",{children:["Item ",t+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},t)),e.jsx(b,{children:e.jsx(p,{render:e.jsx(n,{}),children:"Close"})})]})})},s={args:{title:"Label issues",description:"Butternut squash soup with roasted garlic and thyme"},parameters:{controls:{include:["side","title","description"]}},render:({side:o,title:t,description:c})=>e.jsxs(h,{defaultOpen:!0,children:[e.jsx(y,{render:e.jsx(n,{emphasis:"secondary"}),children:"Review issues"}),e.jsxs(m,{side:o,layout:"sectioned",closeLabel:"Close label issues",children:[e.jsxs(u,{children:[e.jsx(S,{children:t}),e.jsx(g,{children:c})]}),e.jsx(f,{tabIndex:0,role:"region","aria-label":"Missing measurements",children:Array.from({length:24},(x,j)=>e.jsxs("p",{children:["Batch ",j+1," needs a measured serving weight."]},j))})]})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: ({
    side,
    layout,
    title,
    description
  }) => <Sheet defaultOpen>
      <SheetTrigger render={<Button emphasis="secondary" />}>
        Open sheet
      </SheetTrigger>
      <SheetContent side={side} layout={layout} closeLabel="Close">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        {layout === "sectioned" ? <SideSheetPaneInset>
            <p>Check the highlighted fields before exporting the label.</p>
            <SheetClose render={<Button size="small" />}>Done</SheetClose>
          </SideSheetPaneInset> : <SheetFooter>
            <SheetClose render={<Button />}>Done</SheetClose>
          </SheetFooter>}
      </SheetContent>
    </Sheet>
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "top"
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "bottom"
  }
}`,...a.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  ...Playground,
  args: {
    side: "left"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Label issues",
    description: "Butternut squash soup with roasted garlic and thyme"
  },
  parameters: {
    controls: {
      include: ["side", "title", "description"]
    }
  },
  render: ({
    side,
    title,
    description
  }) => <Sheet defaultOpen>
      <SheetTrigger render={<Button emphasis="secondary" />}>
        Review issues
      </SheetTrigger>
      <SheetContent side={side} layout="sectioned" closeLabel="Close label issues">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <SideSheetPaneInset tabIndex={0} role="region" aria-label="Missing measurements">
          {Array.from({
          length: 24
        }, (_, i) => <p key={i}>Batch {i + 1} needs a measured serving weight.</p>)}
        </SideSheetPaneInset>
      </SheetContent>
    </Sheet>
}`,...s.parameters?.docs?.source},description:{story:"The title, description and close button stay visible while the list scrolls.",...s.parameters?.docs?.description}}};const me=["Playground","Top","Bottom","Left","LongContent","Sectioned"];export{a as Bottom,l as Left,d as LongContent,r as Playground,s as Sectioned,i as Top,me as __namedExportsOrder,he as default};
