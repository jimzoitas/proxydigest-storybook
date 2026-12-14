import{j as o}from"./iframe-DqysyKgU.js";import{P as c,a as g,b as u}from"./popover-CskCcPAL.js";import{D as P,a as T,c as b}from"./dialog-nHUYxFbw.js";import{B as p}from"./button-BMuN7qpz.js";import{c as S,T as k,a as D,b as C}from"./tooltip-BZ-acRgy.js";import{T as m}from"./text-D_4E6Dbo.js";import{L as O}from"./label-Bly_sPZT.js";import{I as E}from"./input-gHWOUKkn.js";import"./preload-helper-PPVm8Dsz.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./PopoverPopup-eNV1RYqS.js";import"./ReactStore-CC-kT2WH.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CL3gZYqn.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useRenderElement-BwAc4f20.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CE8J6WAs.js";import"./with-selector-CnG-1beq.js";import"./useTimeout-BCua0deO.js";import"./useOnMount-DwVLf5U5.js";import"./store-Vi8CYh6Z.js";import"./FloatingRootStore-B4k8gGW5.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B-y59qjF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useButton-CVLyGkpJ.js";import"./useBaseUiId-B-N8Ci_0.js";import"./useTriggerFocusGuards-BXSfVxRo.js";import"./useOpenInteractionType-D3PxL-SM.js";import"./useValueAsRef-_OXW-Tp4.js";import"./useValueChanged-C79vUu3q.js";import"./safePolygon-DUCwM5bW.js";import"./usePopupHandleStore-BaNvO3-1.js";import"./inertValue-Boy5lLn7.js";import"./usePositioner-CB9gWms4.js";import"./DirectionContext-DjAW27GI.js";import"./useTriggerSwitchTransition-D61enqoM.js";import"./useAnchoredPopupScrollLock-CwW1EIZ9.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C098ft1g.js";/* empty css               */import"./x-gFsi4VEo.js";import"./createLucideIcon-BmqEkrRq.js";import"./DialogRoot-ZJ_CBeWO.js";import"./DialogTrigger-CcHYP-JL.js";import"./indicator-C-GeCCep.js";import"./Button-CCcbkp62.js";import"./loader-circle-C33TzOET.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BZschEh9.js";import"./useFocus-EzpTrmwv.js";import"./FloatingPortalLite-CCshFx5h.js";import"./useRender-CVeT4MAM.js";/* empty css                    */import"./Input-BiltUohB.js";import"./useSetFieldFocused-DOpWWU8R.js";const Jo={title:"Design System Package/Popover",component:c,parameters:{layout:"fullscreen",controls:{include:["modal","side","align","layout","density","matchAnchorWidth"]}},args:{modal:!1,side:"bottom",align:"center",layout:"content",density:"default",matchAnchorWidth:!1},argTypes:{modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},layout:{control:"inline-radio",options:["content","picker"]},density:{control:"inline-radio",options:["default","compact"]},matchAnchorWidth:{name:"Match anchor width",control:"boolean"}},render:n=>o.jsx(N,{...n})},i={},r={args:{open:!0}},s={args:{open:!0,layout:"picker",align:"start"}},e={args:{open:!0,nearEdge:!0}},t={parameters:{controls:{disable:!0}},render:()=>o.jsx(P,{defaultOpen:!0,children:o.jsxs(T,{closeLabel:"Close",children:[o.jsx(b,{children:"Edit recipe"}),o.jsxs("div",{className:"pf-popover-story-row",children:[o.jsxs(c,{defaultOpen:!0,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:"Recipe options"}),o.jsx(u,{align:"start",children:o.jsx(h,{})})]}),o.jsx(S,{children:o.jsxs(k,{defaultOpen:!0,children:[o.jsx(D,{render:o.jsx(p,{emphasis:"secondary"}),children:"Status"}),o.jsx(C,{side:"right",children:"Saved two minutes ago"})]})})]})]})})};function N({modal:n,side:f,align:v,layout:l,density:x,matchAnchorWidth:j,open:d,nearEdge:y}){const a=l==="picker";return o.jsx("div",{className:"pf-popover-story-frame","data-near-edge":y||void 0,children:o.jsxs(c,{modal:n,defaultOpen:d,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:a?"Choose project":"Recipe options"}),o.jsx(u,{side:f,align:v,layout:l,density:x,matchAnchorWidth:j,"aria-label":a?"Projects":void 0,children:a?o.jsx(w,{}):o.jsx(h,{})})]},String(d))})}function h(){return o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(m,{weight:"semibold",children:"Recipe options"}),o.jsx(m,{tone:"muted",children:"Set the stage for this recipe."}),o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(O,{htmlFor:"story-popover-stage",children:"Stage"}),o.jsx(E,{id:"story-popover-stage",defaultValue:"Development"})]})]})}function w(){return o.jsxs("ul",{className:"pf-popover-story-list",children:[o.jsx("li",{children:"Oat drinks"}),o.jsx("li",{children:"Plant-based yogurt"}),o.jsx("li",{children:"Protein bars"})]})}i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...r.parameters?.docs?.source},description:{story:"The popover surface open, for the light and dark screenshots.",...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    layout: "picker",
    align: "start"
  }
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true
  }
}`,...e.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the popover flips above it and shifts left to stay on screen.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Dialog defaultOpen>
      <DialogContent closeLabel="Close">
        <DialogTitle>Edit recipe</DialogTitle>
        <div className="pf-popover-story-row">
          <Popover defaultOpen>
            <PopoverTrigger render={<Button emphasis="secondary" />}>
              Recipe options
            </PopoverTrigger>
            <PopoverContent align="start">
              <PopoverBody />
            </PopoverContent>
          </Popover>
          <TooltipProvider>
            <Tooltip defaultOpen>
              <TooltipTrigger render={<Button emphasis="secondary" />}>
                Status
              </TooltipTrigger>
              <TooltipContent side="right">
                Saved two minutes ago
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </DialogContent>
    </Dialog>
}`,...t.parameters?.docs?.source},description:{story:"A popover and a tooltip opened inside a modal dialog: both portal above the dialog and its backdrop.",...t.parameters?.docs?.description}}};const Ko=["Playground","Surface","OpenPicker","NearScreenEdge","InDialog"];export{t as InDialog,e as NearScreenEdge,s as OpenPicker,i as Playground,r as Surface,Ko as __namedExportsOrder,Jo as default};
