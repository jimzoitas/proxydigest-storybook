import{j as o}from"./iframe-CC4xfohG.js";import{P as c,a as g,b as u}from"./popover-h4rmPxGc.js";import{D as P,b as T,d as b}from"./dialog-C0NXlJPl.js";import{B as p}from"./button-DrrgijTR.js";import{T as S,a as k,b as D,c as C}from"./tooltip-ZT8Iuf64.js";import{T as m}from"./text-_Rw3N-mb.js";import{L as O}from"./label-BsuCu1Lm.js";import{I as E}from"./input-Cd6BLq3m.js";import"./preload-helper-PPVm8Dsz.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./PopoverPopup-JTTTBomT.js";import"./ReactStore-DVqt8icx.js";import"./index-C4lG6a2W.js";import"./index-uttTCJnH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bi7F3qgA.js";import"./useIsoLayoutEffect-9ajZI-5L.js";import"./useRenderElement-BTdmyhq1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B9VHqPon.js";import"./with-selector-DyxRs6m3.js";import"./useTimeout-DlfsRdaP.js";import"./useOnMount-B9tgddWb.js";import"./store-DsP28VA9.js";import"./FloatingRootStore-CZAmufsi.js";import"./useOpenChangeComplete-BYymFVSQ.js";import"./useAnimationFrame-CjjaNLBO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DttD-Ajk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useButton-Dw8X9zKd.js";import"./useBaseUiId-DAqsHjBI.js";import"./useTriggerFocusGuards-BJF2DLUD.js";import"./useOpenInteractionType-D16Djopo.js";import"./useValueAsRef-BSn1UjNr.js";import"./useValueChanged-B8t_zLF8.js";import"./safePolygon-Bnc0K67E.js";import"./usePopupHandleStore-BdoqzKKB.js";import"./inertValue-Dt1uCQPP.js";import"./usePositioner-bVtniPRO.js";import"./DirectionContext-51BaePZU.js";import"./useTriggerSwitchTransition-C6NColXc.js";import"./useAnchoredPopupScrollLock-B9bQw3tA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DcIy_tKr.js";/* empty css               */import"./x-DeK8S5zS.js";import"./createLucideIcon-CUqdYjQb.js";import"./DialogRoot-GQJ87p4t.js";import"./DialogTrigger-BJCuKqxh.js";import"./indicator-CuBxSo1D.js";import"./Button-CMmkNoZh.js";import"./loader-circle-CcnsheQS.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DlVUhOlo.js";import"./useFocus-BXx8PWBV.js";import"./FloatingPortalLite-YQS5g8ig.js";import"./useRender-1KxjkAnE.js";/* empty css                    */import"./Input-d5qId3pH.js";import"./useLabelableId-Cg2PepAV.js";const Jo={title:"Design System Package/Popover",component:c,parameters:{layout:"fullscreen",controls:{include:["modal","side","align","layout","density","matchAnchorWidth"]}},args:{modal:!1,side:"bottom",align:"center",layout:"content",density:"default",matchAnchorWidth:!1},argTypes:{modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},layout:{control:"inline-radio",options:["content","picker"]},density:{control:"inline-radio",options:["default","compact"]},matchAnchorWidth:{name:"Match anchor width",control:"boolean"}},render:n=>o.jsx(N,{...n})},i={},r={args:{open:!0}},s={args:{open:!0,layout:"picker",align:"start"}},e={args:{open:!0,nearEdge:!0}},t={parameters:{controls:{disable:!0}},render:()=>o.jsx(P,{defaultOpen:!0,children:o.jsxs(T,{closeLabel:"Close",children:[o.jsx(b,{children:"Edit recipe"}),o.jsxs("div",{className:"pf-popover-story-row",children:[o.jsxs(c,{defaultOpen:!0,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:"Recipe options"}),o.jsx(u,{align:"start",children:o.jsx(h,{})})]}),o.jsx(S,{children:o.jsxs(k,{defaultOpen:!0,children:[o.jsx(D,{render:o.jsx(p,{emphasis:"secondary"}),children:"Status"}),o.jsx(C,{side:"right",children:"Saved two minutes ago"})]})})]})]})})};function N({modal:n,side:f,align:v,layout:l,density:x,matchAnchorWidth:j,open:d,nearEdge:y}){const a=l==="picker";return o.jsx("div",{className:"pf-popover-story-frame","data-near-edge":y||void 0,children:o.jsxs(c,{modal:n,defaultOpen:d,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:a?"Choose project":"Recipe options"}),o.jsx(u,{side:f,align:v,layout:l,density:x,matchAnchorWidth:j,"aria-label":a?"Projects":void 0,children:a?o.jsx(w,{}):o.jsx(h,{})})]},String(d))})}function h(){return o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(m,{weight:"semibold",children:"Recipe options"}),o.jsx(m,{tone:"muted",children:"Set the stage for this recipe."}),o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(O,{htmlFor:"story-popover-stage",children:"Stage"}),o.jsx(E,{id:"story-popover-stage",defaultValue:"Development"})]})]})}function w(){return o.jsxs("ul",{className:"pf-popover-story-list",children:[o.jsx("li",{children:"Oat drinks"}),o.jsx("li",{children:"Plant-based yogurt"}),o.jsx("li",{children:"Protein bars"})]})}i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
