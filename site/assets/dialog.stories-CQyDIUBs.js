import{j as e}from"./iframe-C9cf-w0u.js";import{D as i,h as x,a as n,b as a,c as l,g as s,f as h,i as d}from"./dialog-C6Ip-Nja.js";import{B as r}from"./button-Dtq7eBGb.js";import{T as C}from"./text-Bcqe057l.js";import{I as f}from"./input-DECAcvfJ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-5zXHu5Rg.js";import"./createLucideIcon-DY0u1_Rk.js";import"./DialogRoot-i9Ofrv59.js";import"./ReactStore-B-XB5TZ-.js";import"./index-DCWpSku4.js";import"./index-y1qCSHn0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B9khEa39.js";import"./useIsoLayoutEffect-DneDV1WB.js";import"./useRenderElement-Zvaqxior.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DVxLxI68.js";import"./with-selector-BcQO5I4c.js";import"./DialogTrigger-C7a0JBeC.js";import"./useOpenInteractionType-CuYylkTt.js";import"./useTimeout-p4W3nE0m.js";import"./useOnMount-Doidugi8.js";import"./useAnimationFrame-CfKrdLZm.js";import"./useValueAsRef-BvJk970x.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DA4j6IZu.js";import"./useOpenChangeComplete-Dot0EBjZ.js";import"./useTransitionStatus-DqqbQNdN.js";import"./useValueChanged-CNNkQZ8d.js";import"./store-G_Cd1I7x.js";import"./useButton-PoXV5sUx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CIt-yzM5.js";import"./composite-DrRmP47D.js";import"./inertValue-sY_AGGYa.js";import"./usePopupHandleStore-CHHfOHM0.js";import"./indicator-D55vlbhT.js";import"./Button-CLdYgmad.js";import"./loader-circle-CRSTQx_I.js";import"./useRender-yNoMn6AN.js";/* empty css                    */import"./Input-CAtxFxBF.js";import"./useSetFieldFocused-ETXjDONa.js";const je={title:"Design System Package/Dialog",parameters:{layout:"fullscreen",controls:{include:["size","title","description"]}},args:{size:"medium",title:"Rename recipe",description:"Pick a new name for this recipe."},argTypes:{size:{control:"select",options:["small","medium","large","extra-large","workspace","full-screen"]},title:{control:"text"},description:{control:"text"}}},c={render:({size:t,title:o,description:j})=>e.jsxs(i,{defaultOpen:!0,children:[e.jsx(x,{render:e.jsx(r,{emphasis:"secondary"}),children:"Open dialog"}),e.jsxs(n,{size:t,closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(l,{children:o}),e.jsx(s,{children:j})]}),e.jsx(h,{children:e.jsx(d,{render:e.jsx(r,{}),children:"Done"})})]})]})},p={render:()=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{size:"large",closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(l,{children:"Terms of use"}),e.jsx(s,{children:"Scroll to read everything."})]}),Array.from({length:24},(t,o)=>e.jsxs(C,{children:["Paragraph ",o+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."]},o)),e.jsx(h,{children:e.jsx(d,{render:e.jsx(r,{}),children:"Close"})})]})})},g={render:({title:t,description:o})=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{showCloseButton:!1,children:[e.jsxs(a,{children:[e.jsx(l,{children:t}),e.jsx(s,{children:o})]}),e.jsxs(h,{children:[e.jsx(d,{render:e.jsx(r,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(d,{render:e.jsx(r,{}),children:"Save"})]})]})})},m={render:({title:t,description:o})=>e.jsx(i,{defaultOpen:!0,children:e.jsx(n,{flush:!0,closeLabel:"Close",children:e.jsx("div",{className:"pf-dialog-story-flush-band",children:e.jsxs(a,{children:[e.jsx(l,{children:t}),e.jsx(s,{children:o})]})})})})},D={render:()=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{closeLabel:"Close outer",children:[e.jsxs(a,{children:[e.jsx(l,{children:"Outer dialog"}),e.jsx(s,{children:"Another dialog is open on top of this one."})]}),e.jsxs(i,{defaultOpen:!0,children:[e.jsx(x,{render:e.jsx(r,{emphasis:"secondary"}),children:"Open inner"}),e.jsx(n,{closeLabel:"Close inner",children:e.jsxs(a,{children:[e.jsx(l,{children:"Inner dialog"}),e.jsx(s,{children:"Escape closes this one first."})]})})]})]})})},u={render:()=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(l,{children:"Rename recipe"}),e.jsx(s,{children:"Pick a new name for this recipe."})]}),e.jsx("div",{className:"pf-dialog-story-body",children:e.jsx(f,{"aria-label":"Name",defaultValue:"Tomato soup"})}),e.jsxs(h,{children:[e.jsx(d,{render:e.jsx(r,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(d,{render:e.jsx(r,{}),children:"Save"})]})]})})};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: ({
    size,
    title,
    description
  }) => <Dialog defaultOpen>
      <DialogTrigger render={<Button emphasis="secondary" />}>
        Open dialog
      </DialogTrigger>
      <DialogContent size={size} closeLabel="Close">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button />}>Done</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog defaultOpen>
      <DialogContent size="large" closeLabel="Close">
        <DialogHeader>
          <DialogTitle>Terms of use</DialogTitle>
          <DialogDescription>Scroll to read everything.</DialogDescription>
        </DialogHeader>
        {Array.from({
        length: 24
      }, (_, i) => <Text key={i}>
            Paragraph {i + 1}. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </Text>)}
        <DialogFooter>
          <DialogClose render={<Button />}>Close</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: ({
    title,
    description
  }) => <Dialog defaultOpen>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...g.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: ({
    title,
    description
  }) => <Dialog defaultOpen>
      <DialogContent flush closeLabel="Close">
        <div className="pf-dialog-story-flush-band">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
        </div>
      </DialogContent>
    </Dialog>
}`,...m.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog defaultOpen>
      <DialogContent closeLabel="Close outer">
        <DialogHeader>
          <DialogTitle>Outer dialog</DialogTitle>
          <DialogDescription>
            Another dialog is open on top of this one.
          </DialogDescription>
        </DialogHeader>
        <Dialog defaultOpen>
          <DialogTrigger render={<Button emphasis="secondary" />}>
            Open inner
          </DialogTrigger>
          <DialogContent closeLabel="Close inner">
            <DialogHeader>
              <DialogTitle>Inner dialog</DialogTitle>
              <DialogDescription>
                Escape closes this one first.
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>
}`,...D.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog defaultOpen>
      <DialogContent closeLabel="Close">
        <DialogHeader>
          <DialogTitle>Rename recipe</DialogTitle>
          <DialogDescription>
            Pick a new name for this recipe.
          </DialogDescription>
        </DialogHeader>
        <div className="pf-dialog-story-body">
          <Input aria-label="Name" defaultValue="Tomato soup" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button emphasis="secondary" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...u.parameters?.docs?.source}}};const Ce=["Playground","LongContent","WithoutCloseButton","Flush","Nested","WithForm"];export{m as Flush,p as LongContent,D as Nested,c as Playground,u as WithForm,g as WithoutCloseButton,Ce as __namedExportsOrder,je as default};
