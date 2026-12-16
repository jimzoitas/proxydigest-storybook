import{j as e}from"./iframe-DjsGA563.js";import{D as o,h as f,a as i,b as s,c as n,g as l,f as g,i as t,V as C,j as y}from"./dialog-BOajFaTW.js";import{B as r}from"./button-DYGzYgI9.js";import{T as w}from"./text-DfWDV7w7.js";import{I as O}from"./input-DbiwwwjZ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-DnkSB0wr.js";import"./createLucideIcon-Z8D7NMCU.js";import"./DialogRoot-CXnyuVLH.js";import"./ReactStore-BxmY4qQb.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-ClmrBGL2.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useRenderElement-CdVmce1l.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-smNzADwW.js";import"./with-selector-DC61pNhE.js";import"./DialogTrigger-C6yKF818.js";import"./useOpenInteractionType-CwwnsyXj.js";import"./useTimeout-DK4S4qgE.js";import"./useOnMount-C-5MPYQ6.js";import"./useAnimationFrame-DvfagH1N.js";import"./useValueAsRef-Bf0fLaIa.js";import"./FloatingRootStore-BH8tezP-.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./useTransitionStatus-VcGj0kkd.js";import"./useValueChanged-B2pNf4dw.js";import"./store-CXPUS8cP.js";import"./useButton-BT7KrKch.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B-ujyHsJ.js";import"./composite-DrRmP47D.js";import"./inertValue-BEtH0wmu.js";import"./usePopupHandleStore-CwwDrsgO.js";import"./indicator-DyPkPTgN.js";import"./Button-L2rSOt-M.js";import"./loader-circle-DHnbHyvS.js";import"./tooltip--ia1LwnA.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DEV1e4xh.js";import"./safePolygon-CO9FMkzk.js";import"./useFocus-CL9ISaKA.js";import"./FloatingPortalLite-DC2eQ8Nh.js";import"./usePositioner-DIqv0QMo.js";import"./DirectionContext-BErQ_L8M.js";import"./useRender-IyT20ebX.js";/* empty css                    */import"./Input-B3wxPsq3.js";import"./useSetFieldFocused-BkEjYoK_.js";const Fe={title:"Design System Package/Dialog",parameters:{layout:"fullscreen",controls:{include:["size","title","description"]}},args:{size:"medium",title:"Rename recipe",description:"Pick a new name for this recipe."},argTypes:{size:{control:"select",options:["small","medium","large","extra-large","workspace","image","full-screen"]},title:{control:"text"},description:{control:"text"}}},p={render:({size:d,title:a,description:b})=>e.jsxs(o,{defaultOpen:!0,children:[e.jsx(f,{render:e.jsx(r,{emphasis:"secondary"}),children:"Open dialog"}),e.jsxs(i,{size:d,closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(n,{children:a}),e.jsx(l,{children:b})]}),e.jsx(g,{children:e.jsx(t,{render:e.jsx(r,{}),children:"Done"})})]})]})},m={render:()=>e.jsx(o,{defaultOpen:!0,children:e.jsxs(i,{size:"large",closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(n,{children:"Terms of use"}),e.jsx(l,{children:"Scroll to read everything."})]}),Array.from({length:24},(d,a)=>e.jsxs(w,{children:["Paragraph ",a+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."]},a)),e.jsx(g,{children:e.jsx(t,{render:e.jsx(r,{}),children:"Close"})})]})})},D={render:({title:d,description:a})=>e.jsx(o,{defaultOpen:!0,children:e.jsxs(i,{showCloseButton:!1,children:[e.jsxs(s,{children:[e.jsx(n,{children:d}),e.jsx(l,{children:a})]}),e.jsxs(g,{children:[e.jsx(t,{render:e.jsx(r,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(t,{render:e.jsx(r,{}),children:"Save"})]})]})})},h={render:({title:d,description:a})=>e.jsx(o,{defaultOpen:!0,children:e.jsx(i,{flush:!0,closeLabel:"Close",children:e.jsx("div",{className:"pf-dialog-story-flush-band",children:e.jsxs(s,{children:[e.jsx(n,{children:d}),e.jsx(l,{children:a})]})})})})},u={render:()=>e.jsx(o,{defaultOpen:!0,children:e.jsxs(i,{closeLabel:"Close outer",children:[e.jsxs(s,{children:[e.jsx(n,{children:"Outer dialog"}),e.jsx(l,{children:"Another dialog is open on top of this one."})]}),e.jsxs(o,{defaultOpen:!0,children:[e.jsx(f,{render:e.jsx(r,{emphasis:"secondary"}),children:"Open inner"}),e.jsx(i,{closeLabel:"Close inner",children:e.jsxs(s,{children:[e.jsx(n,{children:"Inner dialog"}),e.jsx(l,{children:"Escape closes this one first."})]})})]})]})})},x={render:()=>e.jsx(o,{defaultOpen:!0,children:e.jsxs(i,{closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(n,{children:"Rename recipe"}),e.jsx(l,{children:"Pick a new name for this recipe."})]}),e.jsx("div",{className:"pf-dialog-story-body",children:e.jsx(O,{"aria-label":"Name",defaultValue:"Tomato soup"})}),e.jsxs(g,{children:[e.jsx(t,{render:e.jsx(r,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(t,{render:e.jsx(r,{}),children:"Save"})]})]})})},c={parameters:{controls:{disable:!0}},render:()=>e.jsxs(o,{defaultOpen:!0,children:[e.jsx(f,{render:e.jsx(r,{emphasis:"secondary"}),children:"Open recipe links"}),e.jsxs(i,{closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(n,{children:"Recipe links"}),e.jsx(l,{render:e.jsx(C,{}),children:"Review which parent recipes will change."})]}),e.jsx(g,{children:e.jsxs(t,{render:e.jsx(r,{}),children:["Done ",e.jsx(C,{children:"reviewing Starter"})]})})]})]})},T="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240"><rect width="640" height="240" fill="whitesmoke"/><path d="M80 160L230 120L370 145L560 58" stroke="teal" stroke-width="8" fill="none"/></svg>'),j={render:()=>e.jsxs(o,{children:[e.jsx(y,{src:T,alt:"Rising trend","aria-label":"Enlarge trend chart"}),e.jsxs(i,{size:"image",closeLabel:"Close preview",children:[e.jsx(n,{render:e.jsx(C,{}),children:"Trend chart"}),e.jsx("img",{src:T,alt:"Rising trend"})]})]})};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
      <DialogImageTrigger src={diagram} alt="Rising trend" aria-label="Enlarge trend chart" />
      <DialogContent size="image" closeLabel="Close preview">
        <DialogTitle render={<VisuallyHidden />}>Trend chart</DialogTitle>
        <img src={diagram} alt="Rising trend" />
      </DialogContent>
    </Dialog>
}`,...j.parameters?.docs?.source}}};const ke=["Playground","LongContent","WithoutCloseButton","Flush","Nested","WithForm","AccessibleContext","ImageViewer"];export{c as AccessibleContext,h as Flush,j as ImageViewer,m as LongContent,u as Nested,p as Playground,x as WithForm,D as WithoutCloseButton,ke as __namedExportsOrder,Fe as default};
