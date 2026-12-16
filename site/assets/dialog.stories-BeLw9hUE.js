import{j as e}from"./iframe-C0bvcu5-.js";import{D as i,h as j,a as n,b as s,c as l,g as a,f as p,i as t,V as C}from"./dialog-xE4XK8rG.js";import{B as o}from"./button-BgSRHB09.js";import{T}from"./text-DUzByTmq.js";import{I as y}from"./input-BsNoB-3c.js";import"./preload-helper-PPVm8Dsz.js";/* empty css               */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./x-pvhrTLwD.js";import"./createLucideIcon-DMzETc0P.js";import"./DialogRoot-CoXSuH3D.js";import"./ReactStore-CKKiWn-K.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CrEA8qA-.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useRenderElement-C2gk2x9g.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./DialogTrigger-DDK4Jage.js";import"./useOpenInteractionType-e1f8aXsf.js";import"./useTimeout-CBUbJ5Vp.js";import"./useOnMount-DELtq7Qa.js";import"./useAnimationFrame-bVAcItaH.js";import"./useValueAsRef-CsMKhEen.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./useTransitionStatus-oLds7LT1.js";import"./useValueChanged-KnxDNrtE.js";import"./store-BuwtRqYM.js";import"./useButton-DLSAiVHl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CMEm2ptJ.js";import"./composite-DrRmP47D.js";import"./inertValue-BShNnttv.js";import"./usePopupHandleStore-BqUf0EJs.js";import"./indicator-CSIfeDmA.js";import"./Button-Bx0z3sLR.js";import"./loader-circle-D7mZOh4i.js";import"./tooltip-xgjbSIr8.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bqj1OQSz.js";import"./safePolygon-73KSv2aG.js";import"./useFocus-B34mLBJu.js";import"./FloatingPortalLite-BkQ6CMnB.js";import"./usePositioner-Dqz-Kduu.js";import"./DirectionContext-cKO4YBU6.js";import"./useRender-CUmWKEfo.js";/* empty css                    */import"./Input-DbdvMJy6.js";import"./useSetFieldFocused-B0xvmruU.js";const ve={title:"Design System Package/Dialog",parameters:{layout:"fullscreen",controls:{include:["size","title","description"]}},args:{size:"medium",title:"Rename recipe",description:"Pick a new name for this recipe."},argTypes:{size:{control:"select",options:["small","medium","large","extra-large","workspace","full-screen"]},title:{control:"text"},description:{control:"text"}}},g={render:({size:d,title:r,description:f})=>e.jsxs(i,{defaultOpen:!0,children:[e.jsx(j,{render:e.jsx(o,{emphasis:"secondary"}),children:"Open dialog"}),e.jsxs(n,{size:d,closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(l,{children:r}),e.jsx(a,{children:f})]}),e.jsx(p,{children:e.jsx(t,{render:e.jsx(o,{}),children:"Done"})})]})]})},m={render:()=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{size:"large",closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(l,{children:"Terms of use"}),e.jsx(a,{children:"Scroll to read everything."})]}),Array.from({length:24},(d,r)=>e.jsxs(T,{children:["Paragraph ",r+1,". Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."]},r)),e.jsx(p,{children:e.jsx(t,{render:e.jsx(o,{}),children:"Close"})})]})})},D={render:({title:d,description:r})=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{showCloseButton:!1,children:[e.jsxs(s,{children:[e.jsx(l,{children:d}),e.jsx(a,{children:r})]}),e.jsxs(p,{children:[e.jsx(t,{render:e.jsx(o,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(t,{render:e.jsx(o,{}),children:"Save"})]})]})})},u={render:({title:d,description:r})=>e.jsx(i,{defaultOpen:!0,children:e.jsx(n,{flush:!0,closeLabel:"Close",children:e.jsx("div",{className:"pf-dialog-story-flush-band",children:e.jsxs(s,{children:[e.jsx(l,{children:d}),e.jsx(a,{children:r})]})})})})},h={render:()=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{closeLabel:"Close outer",children:[e.jsxs(s,{children:[e.jsx(l,{children:"Outer dialog"}),e.jsx(a,{children:"Another dialog is open on top of this one."})]}),e.jsxs(i,{defaultOpen:!0,children:[e.jsx(j,{render:e.jsx(o,{emphasis:"secondary"}),children:"Open inner"}),e.jsx(n,{closeLabel:"Close inner",children:e.jsxs(s,{children:[e.jsx(l,{children:"Inner dialog"}),e.jsx(a,{children:"Escape closes this one first."})]})})]})]})})},x={render:()=>e.jsx(i,{defaultOpen:!0,children:e.jsxs(n,{closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(l,{children:"Rename recipe"}),e.jsx(a,{children:"Pick a new name for this recipe."})]}),e.jsx("div",{className:"pf-dialog-story-body",children:e.jsx(y,{"aria-label":"Name",defaultValue:"Tomato soup"})}),e.jsxs(p,{children:[e.jsx(t,{render:e.jsx(o,{emphasis:"secondary"}),children:"Cancel"}),e.jsx(t,{render:e.jsx(o,{}),children:"Save"})]})]})})},c={parameters:{controls:{disable:!0}},render:()=>e.jsxs(i,{defaultOpen:!0,children:[e.jsx(j,{render:e.jsx(o,{emphasis:"secondary"}),children:"Open recipe links"}),e.jsxs(n,{closeLabel:"Close",children:[e.jsxs(s,{children:[e.jsx(l,{children:"Recipe links"}),e.jsx(a,{render:e.jsx(C,{}),children:"Review which parent recipes will change."})]}),e.jsx(p,{children:e.jsxs(t,{render:e.jsx(o,{}),children:["Done ",e.jsx(C,{children:"reviewing Starter"})]})})]})]})};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source},description:{story:"Screen readers announce the description and which parent the action belongs to.",...c.parameters?.docs?.description}}};const Be=["Playground","LongContent","WithoutCloseButton","Flush","Nested","WithForm","AccessibleContext"];export{c as AccessibleContext,u as Flush,m as LongContent,h as Nested,g as Playground,x as WithForm,D as WithoutCloseButton,Be as __namedExportsOrder,ve as default};
