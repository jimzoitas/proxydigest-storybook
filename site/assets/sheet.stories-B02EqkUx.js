import{j as e}from"./iframe-BYpAoB9D.js";import{a as h,b as y,c as m,d as u,e as S,f as g,S as f,g as p,h as b}from"./sheet-BOwmAMnG.js";import{B as n}from"./button-H-gECZ5C.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-oyyJF-lw.js";import"./createLucideIcon-CMvDxk2H.js";import"./DialogRoot-Ct4_5hJ9.js";import"./ReactStore-mhlZQ2k5.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bh8lrvnU.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./useRenderElement-GpeqIV8F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./DialogTrigger-CA-jMCqm.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./useTimeout-BPuS_Jw8.js";import"./useOnMount-D-0M1rid.js";import"./useAnimationFrame-DNqlo5CN.js";import"./useValueAsRef-DIUZOM9e.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./useTransitionStatus-DDpov-BE.js";import"./useValueChanged-BiZbaImI.js";import"./store-BNlEwhbk.js";import"./useButton-CHKdSRLE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BGvFe0E5.js";import"./composite-DrRmP47D.js";import"./inertValue-BaW1TAh7.js";import"./usePopupHandleStore-DvPPeho2.js";import"./indicator-DnRND5ql.js";import"./Button-DcBo1mpd.js";import"./loader-circle-BQdQ5Qnc.js";const he={title:"Design System Package/Sheet",parameters:{layout:"fullscreen",controls:{include:["side","layout","title","description"]}},args:{side:"right",layout:"default",title:"Filters",description:"Narrow the list of recipes."},argTypes:{side:{control:"inline-radio",options:["top","right","bottom","left"]},title:{control:"text"},layout:{control:"inline-radio",options:["default","sectioned"]},description:{control:"text"}}},r={render:({side:o,layout:t,title:c,description:x})=>e.jsxs(h,{defaultOpen:!0,children:[e.jsx(y,{render:e.jsx(n,{emphasis:"secondary"}),children:"Open sheet"}),e.jsxs(m,{side:o,layout:t,closeLabel:"Close",children:[e.jsxs(u,{children:[e.jsx(S,{children:c}),e.jsx(g,{children:x})]}),t==="sectioned"?e.jsxs(f,{children:[e.jsx("p",{children:"Check the highlighted fields before exporting the label."}),e.jsx(p,{render:e.jsx(n,{size:"small"}),children:"Done"})]}):e.jsx(b,{children:e.jsx(p,{render:e.jsx(n,{}),children:"Done"})})]})]})},i={...r,args:{side:"top"}},a={...r,args:{side:"bottom"}},l={...r,args:{side:"left"}},d={render:()=>e.jsx(h,{defaultOpen:!0,children:e.jsxs(m,{closeLabel:"Close",children:[e.jsxs(u,{children:[e.jsx(S,{children:"Release notes"}),e.jsx(g,{children:"Scroll to read everything."})]}),Array.from({length:30},(o,t)=>e.jsxs("p",{children:["Item ",t+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore."]},t)),e.jsx(b,{children:e.jsx(p,{render:e.jsx(n,{}),children:"Close"})})]})})},s={args:{title:"Label issues",description:"Butternut squash soup with roasted garlic and thyme"},parameters:{controls:{include:["side","title","description"]}},render:({side:o,title:t,description:c})=>e.jsxs(h,{defaultOpen:!0,children:[e.jsx(y,{render:e.jsx(n,{emphasis:"secondary"}),children:"Review issues"}),e.jsxs(m,{side:o,layout:"sectioned",closeLabel:"Close label issues",children:[e.jsxs(u,{children:[e.jsx(S,{children:t}),e.jsx(g,{children:c})]}),e.jsx(f,{tabIndex:0,role:"region","aria-label":"Missing measurements",children:Array.from({length:24},(x,j)=>e.jsxs("p",{children:["Batch ",j+1," needs a measured serving weight."]},j))})]})]})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
