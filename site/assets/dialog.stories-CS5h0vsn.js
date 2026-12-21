import{j as e}from"./iframe-BBISzmCI.js";import{D as r,a as T,b as o,c as a,d as n,e as s,h as g,i as t,V as f,j as w}from"./dialog-C6sDVPQU.js";import{B as i}from"./button-Cn_tPoD8.js";import{T as O}from"./text-CTQklgS1.js";import{I as H}from"./input-CtRo9kaA.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-Dj65AL25.js";import"./createLucideIcon-D50Xmh0v.js";import"./DialogRoot-DrkrAN4w.js";import"./ReactStore-Bb1K8Hvp.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CFO_jWR0.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./useRenderElement-wfMbnF1W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BJdr7SDW.js";import"./with-selector-CUXCYE9F.js";import"./DialogTrigger-C1-ye1r5.js";import"./useOpenInteractionType-BXiGD8up.js";import"./useTimeout-D3SxpvOQ.js";import"./useOnMount-BYuI2ix4.js";import"./useAnimationFrame-c7pv5sj5.js";import"./useValueAsRef-DD6NltCK.js";import"./FloatingRootStore-CGlYY8rR.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./useTransitionStatus-BH9lDyop.js";import"./useValueChanged-DHm8UtBL.js";import"./store-PpR6QJfq.js";import"./useButton-TGvxt90D.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DG92bvco.js";import"./composite-DrRmP47D.js";import"./inertValue-DMeClmT9.js";import"./usePopupHandleStore-Dri5qEKt.js";import"./indicator-Cvi9FYG6.js";import"./Button-JaNEqThB.js";import"./loader-circle-DDITVl-3.js";import"./tooltip-CTZJKCxP.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BZBe7xgk.js";import"./safePolygon-Cj1t88F1.js";import"./useFocus-CWsz9ea7.js";import"./FloatingPortalLite-Boa3lr_3.js";import"./usePositioner-CCmMOhSP.js";import"./DirectionContext-CiKaytIZ.js";import"./useRender-D5pxNUx1.js";/* empty css                    */import"./Input-59FL9uZO.js";import"./useSetFieldFocused--Xi4dqEj.js";const Fe={title:"Design System Package/Dialog",parameters:{layout:"fullscreen",controls:{include:["size","title","description"]}},args:{size:"medium",title:"Rename recipe",description:"Pick a new name for this recipe."},argTypes:{size:{control:"select",options:["small","medium","large","extra-large","workspace","image","full-screen"]},title:{control:"text"},description:{control:"text"}}},p={render:({size:d,title:l,description:b})=>e.jsxs(r,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open dialog"}),e.jsxs(o,{size:d,closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(n,{children:l}),e.jsx(s,{children:b})]}),e.jsx(g,{children:e.jsx(t,{render:e.jsx(i,{}),children:"Done"})})]})]})},m={render:()=>e.jsx(r,{defaultOpen:!0,children:e.jsxs(o,{size:"large",closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(n,{children:"Terms of use"}),e.jsx(s,{children:"Scroll to read everything."})]}),Array.from({length:24},(d,l)=>e.jsxs(O,{children:["Paragraph ",l+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."]},l)),e.jsx(g,{children:e.jsx(t,{render:e.jsx(i,{}),children:"Close"})})]})})},D={render:({title:d,description:l})=>e.jsx(r,{defaultOpen:!0,children:e.jsxs(o,{showCloseButton:!1,children:[e.jsxs(a,{children:[e.jsx(n,{children:d}),e.jsx(s,{children:l})]}),e.jsxs(g,{children:[e.jsx(t,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(t,{render:e.jsx(i,{}),children:"Save"})]})]})})},h={render:({title:d,description:l})=>e.jsx(r,{defaultOpen:!0,children:e.jsx(o,{flush:!0,closeLabel:"Close",children:e.jsx("div",{className:"pf-dialog-story-flush-band",children:e.jsxs(a,{children:[e.jsx(n,{children:d}),e.jsx(s,{children:l})]})})})})},u={render:()=>e.jsx(r,{defaultOpen:!0,children:e.jsxs(o,{closeLabel:"Close outer",children:[e.jsxs(a,{children:[e.jsx(n,{children:"Outer dialog"}),e.jsx(s,{children:"Another dialog is open on top of this one."})]}),e.jsxs(r,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open inner"}),e.jsx(o,{closeLabel:"Close inner",children:e.jsxs(a,{children:[e.jsx(n,{children:"Inner dialog"}),e.jsx(s,{children:"Escape closes this one first."})]})})]})]})})},x={render:()=>e.jsx(r,{defaultOpen:!0,children:e.jsxs(o,{closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(n,{children:"Rename recipe"}),e.jsx(s,{children:"Pick a new name for this recipe."})]}),e.jsx("div",{className:"pf-dialog-story-body",children:e.jsx(H,{"aria-label":"Name",defaultValue:"Tomato soup"})}),e.jsxs(g,{children:[e.jsx(t,{render:e.jsx(i,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(t,{render:e.jsx(i,{}),children:"Save"})]})]})})},c={parameters:{controls:{disable:!0}},render:()=>e.jsxs(r,{defaultOpen:!0,children:[e.jsx(T,{render:e.jsx(i,{emphasis:"secondary"}),children:"Open recipe links"}),e.jsxs(o,{closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(n,{children:"Recipe links"}),e.jsx(s,{render:e.jsx(f,{}),children:"Review which parent recipes will change."})]}),e.jsx(g,{children:e.jsxs(t,{render:e.jsx(i,{}),children:["Done ",e.jsx(f,{children:"reviewing Starter"})]})})]})]})},y="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240"><rect width="640" height="240" fill="whitesmoke"/><path d="M80 160L230 120L370 145L560 58" stroke="teal" stroke-width="8" fill="none"/></svg>'),j={render:()=>e.jsxs(r,{children:[e.jsx(w,{src:y,loading:"lazy",alt:"Rising trend","aria-label":"Enlarge trend chart"}),e.jsxs(o,{size:"image",closeLabel:"Close preview",children:[e.jsx(n,{render:e.jsx(f,{}),children:"Trend chart"}),e.jsx("img",{src:y,alt:"Rising trend"})]})]})},C={parameters:{docs:{description:{story:"Use picker height for a stable frame with a scrolling body. The viewport limit still applies."}}},render:()=>e.jsx(r,{defaultOpen:!0,children:e.jsxs(o,{size:"extra-large",height:"picker",closeLabel:"Close",children:[e.jsxs(a,{children:[e.jsx(n,{children:"Choose a document"}),e.jsx(s,{children:"The picker stays the same height as results change."})]}),e.jsx(i,{children:"Specification.pdf"})]})})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Dialog defaultOpen>
      <DialogTrigger render={<Button emphasis="secondary" />}>
        Open recipe links
      </DialogTrigger>
      <DialogContent closeLabel="Close">
        <DialogHeader>
          <DialogTitle>Recipe links</DialogTitle>
          <DialogDescription render={<VisuallyHidden />}>
            Review which parent recipes will change.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button />}>
            Done <VisuallyHidden>reviewing Starter</VisuallyHidden>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...c.parameters?.docs?.source},description:{story:"Screen readers announce the description and which parent the action belongs to.",...c.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogImageTrigger src={diagram} loading="lazy" alt="Rising trend" aria-label="Enlarge trend chart" />
      <DialogContent size="image" closeLabel="Close preview">
        <DialogTitle render={<VisuallyHidden />}>Trend chart</DialogTitle>
        <img src={diagram} alt="Rising trend" />
      </DialogContent>
    </Dialog>
}`,...j.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Use picker height for a stable frame with a scrolling body. The viewport limit still applies."
      }
    }
  },
  render: () => <Dialog defaultOpen>
      <DialogContent size="extra-large" height="picker" closeLabel="Close">
        <DialogHeader>
          <DialogTitle>Choose a document</DialogTitle>
          <DialogDescription>
            The picker stays the same height as results change.
          </DialogDescription>
        </DialogHeader>
        <Button>Specification.pdf</Button>
      </DialogContent>
    </Dialog>
}`,...C.parameters?.docs?.source}}};const ze=["Playground","LongContent","WithoutCloseButton","Flush","Nested","WithForm","AccessibleContext","ImageViewer","PickerHeight"];export{c as AccessibleContext,h as Flush,j as ImageViewer,m as LongContent,u as Nested,C as PickerHeight,p as Playground,x as WithForm,D as WithoutCloseButton,ze as __namedExportsOrder,Fe as default};
