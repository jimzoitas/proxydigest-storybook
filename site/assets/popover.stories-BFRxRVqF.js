import{j as o}from"./iframe-BIKLhLkC.js";import{P as c,a as g,b as u}from"./popover-PGO3C0OW.js";import{D as P,a as T,c as b}from"./dialog-CY8MgOhX.js";import{B as p}from"./button-CMUwD63I.js";import{c as S,T as k,a as D,b as C}from"./tooltip-o4zvUzvO.js";import{T as m}from"./text-ByjChltx.js";import{L as O}from"./label-BFowl3e8.js";import{I as E}from"./input-Djl6YyIv.js";import"./preload-helper-PPVm8Dsz.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./PopoverPopup-Binv6-er.js";import"./ReactStore-IUB8O15H.js";import"./index-CT5b0-Ri.js";import"./index-B8ZFGp2S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BcPm8xmH.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./useRenderElement-C1kOFS18.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B2PCJDKa.js";import"./with-selector-C0KYnM2t.js";import"./useTimeout-CHLtYGZs.js";import"./useOnMount-BALEuz1S.js";import"./store-DA6fZdSz.js";import"./FloatingRootStore-CvIZ-gfy.js";import"./useOpenChangeComplete-BejOLEzM.js";import"./useAnimationFrame-DdPX3ZqQ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BpXTImwA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useButton-DPGyGbSf.js";import"./useBaseUiId-Br3FVq_U.js";import"./useTriggerFocusGuards-CxYcp0La.js";import"./useOpenInteractionType-BEm4ez0M.js";import"./useValueAsRef-DFXJoZxu.js";import"./useValueChanged-BQy7zv2O.js";import"./safePolygon-BXsRffqD.js";import"./usePopupHandleStore-DArjwTJP.js";import"./inertValue-ByrvH5NY.js";import"./usePositioner-BycYYJDR.js";import"./DirectionContext-CNw9OywM.js";import"./useTriggerSwitchTransition-Bou4P0lq.js";import"./useAnchoredPopupScrollLock-CamAq709.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLtykEl2.js";/* empty css               */import"./x-DREqawpf.js";import"./createLucideIcon-S--tn2u3.js";import"./DialogRoot-B6Uoobbz.js";import"./DialogTrigger-TyU4H_m8.js";import"./indicator-BXweM3LQ.js";import"./Button-CVhNIkcr.js";import"./loader-circle-DBTtxO6e.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CY9zY-KE.js";import"./useFocus-BNBJxfkN.js";import"./FloatingPortalLite-yuMvztpk.js";import"./useRender-CWfdabCu.js";/* empty css                    */import"./Input-CBhQz2XW.js";import"./useSetFieldFocused-aucaXQw1.js";const Jo={title:"Design System Package/Popover",component:c,parameters:{layout:"fullscreen",controls:{include:["modal","side","align","layout","density","matchAnchorWidth"]}},args:{modal:!1,side:"bottom",align:"center",layout:"content",density:"default",matchAnchorWidth:!1},argTypes:{modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},layout:{control:"inline-radio",options:["content","picker"]},density:{control:"inline-radio",options:["default","compact"]},matchAnchorWidth:{name:"Match anchor width",control:"boolean"}},render:n=>o.jsx(N,{...n})},i={},r={args:{open:!0}},s={args:{open:!0,layout:"picker",align:"start"}},e={args:{open:!0,nearEdge:!0}},t={parameters:{controls:{disable:!0}},render:()=>o.jsx(P,{defaultOpen:!0,children:o.jsxs(T,{closeLabel:"Close",children:[o.jsx(b,{children:"Edit recipe"}),o.jsxs("div",{className:"pf-popover-story-row",children:[o.jsxs(c,{defaultOpen:!0,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:"Recipe options"}),o.jsx(u,{align:"start",children:o.jsx(h,{})})]}),o.jsx(S,{children:o.jsxs(k,{defaultOpen:!0,children:[o.jsx(D,{render:o.jsx(p,{emphasis:"secondary"}),children:"Status"}),o.jsx(C,{side:"right",children:"Saved two minutes ago"})]})})]})]})})};function N({modal:n,side:f,align:v,layout:l,density:x,matchAnchorWidth:j,open:d,nearEdge:y}){const a=l==="picker";return o.jsx("div",{className:"pf-popover-story-frame","data-near-edge":y||void 0,children:o.jsxs(c,{modal:n,defaultOpen:d,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:a?"Choose project":"Recipe options"}),o.jsx(u,{side:f,align:v,layout:l,density:x,matchAnchorWidth:j,"aria-label":a?"Projects":void 0,children:a?o.jsx(w,{}):o.jsx(h,{})})]},String(d))})}function h(){return o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(m,{weight:"semibold",children:"Recipe options"}),o.jsx(m,{tone:"muted",children:"Set the stage for this recipe."}),o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(O,{htmlFor:"story-popover-stage",children:"Stage"}),o.jsx(E,{id:"story-popover-stage",defaultValue:"Development"})]})]})}function w(){return o.jsxs("ul",{className:"pf-popover-story-list",children:[o.jsx("li",{children:"Oat drinks"}),o.jsx("li",{children:"Plant-based yogurt"}),o.jsx("li",{children:"Protein bars"})]})}i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
