import{j as o}from"./iframe-CxMNS0z3.js";import{P as c,a as g,b as u}from"./popover-CG3QE4DE.js";import{D as P,b as T,d as b}from"./dialog-DzcA8Wtx.js";import{B as p}from"./button-CaK9-lmU.js";import{T as S,a as k,b as D,c as C}from"./tooltip-DoGKsUXu.js";import{T as m}from"./text-lO07-rIS.js";import{L as O}from"./label-BAUBfzLM.js";import{I as E}from"./input-Dedj7LIK.js";import"./preload-helper-PPVm8Dsz.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./PopoverPopup-Bcv8R_OS.js";import"./ReactStore-DhIgWMua.js";import"./index-ChcImvTB.js";import"./index-Bngh0eIE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-qUYcxbDA.js";import"./useIsoLayoutEffect-B2xhW-0j.js";import"./useRenderElement-CgYAsuUV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D8oP--6Y.js";import"./with-selector-Gz6l-z8w.js";import"./useTimeout-DMUjiaUI.js";import"./useOnMount-WXmU5W0J.js";import"./store-Dv-0Ud73.js";import"./FloatingRootStore-bM7EO3w8.js";import"./useOpenChangeComplete-BeeZAv_n.js";import"./useAnimationFrame-DXcfQs-b.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CKY99hN-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useButton-DGiXYbLq.js";import"./useBaseUiId-8hmoI5rs.js";import"./useTriggerFocusGuards-BbyHrLRU.js";import"./useOpenInteractionType-DiW4U81R.js";import"./useValueAsRef-BdGTOPDv.js";import"./useValueChanged-DP45LKBw.js";import"./safePolygon-DhurTLNN.js";import"./usePopupHandleStore-86xTFU0y.js";import"./inertValue-Cq6e9KXu.js";import"./usePositioner-BZ-KSxyM.js";import"./DirectionContext-BI67QbEh.js";import"./useTriggerSwitchTransition-9Oi0HNY9.js";import"./useAnchoredPopupScrollLock-n2-Xu38f.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DMPz2yG4.js";/* empty css               */import"./x-DiDsdqyI.js";import"./createLucideIcon-BsY0jMre.js";import"./DialogRoot-CpTsVgIQ.js";import"./DialogTrigger-CqsJpNiU.js";import"./indicator-BQzz9eV2.js";import"./Button-D9A7k9aL.js";import"./loader-circle-DXuQekBy.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BR_qI9so.js";import"./useFocus-K0-XQ60Z.js";import"./FloatingPortalLite-cICV-_R-.js";import"./useRender-CYjk-AYB.js";/* empty css                    */import"./Input-BgPFZ0Ol.js";import"./useLabelableId-Bx-gvL8n.js";const Jo={title:"Design System Package/Popover",component:c,parameters:{layout:"fullscreen",controls:{include:["modal","side","align","layout","density","matchAnchorWidth"]}},args:{modal:!1,side:"bottom",align:"center",layout:"content",density:"default",matchAnchorWidth:!1},argTypes:{modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},layout:{control:"inline-radio",options:["content","picker"]},density:{control:"inline-radio",options:["default","compact"]},matchAnchorWidth:{name:"Match anchor width",control:"boolean"}},render:n=>o.jsx(N,{...n})},i={},r={args:{open:!0}},s={args:{open:!0,layout:"picker",align:"start"}},e={args:{open:!0,nearEdge:!0}},t={parameters:{controls:{disable:!0}},render:()=>o.jsx(P,{defaultOpen:!0,children:o.jsxs(T,{closeLabel:"Close",children:[o.jsx(b,{children:"Edit recipe"}),o.jsxs("div",{className:"pf-popover-story-row",children:[o.jsxs(c,{defaultOpen:!0,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:"Recipe options"}),o.jsx(u,{align:"start",children:o.jsx(h,{})})]}),o.jsx(S,{children:o.jsxs(k,{defaultOpen:!0,children:[o.jsx(D,{render:o.jsx(p,{emphasis:"secondary"}),children:"Status"}),o.jsx(C,{side:"right",children:"Saved two minutes ago"})]})})]})]})})};function N({modal:n,side:f,align:v,layout:l,density:x,matchAnchorWidth:j,open:d,nearEdge:y}){const a=l==="picker";return o.jsx("div",{className:"pf-popover-story-frame","data-near-edge":y||void 0,children:o.jsxs(c,{modal:n,defaultOpen:d,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:a?"Choose project":"Recipe options"}),o.jsx(u,{side:f,align:v,layout:l,density:x,matchAnchorWidth:j,"aria-label":a?"Projects":void 0,children:a?o.jsx(w,{}):o.jsx(h,{})})]},String(d))})}function h(){return o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(m,{weight:"semibold",children:"Recipe options"}),o.jsx(m,{tone:"muted",children:"Set the stage for this recipe."}),o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(O,{htmlFor:"story-popover-stage",children:"Stage"}),o.jsx(E,{id:"story-popover-stage",defaultValue:"Development"})]})]})}function w(){return o.jsxs("ul",{className:"pf-popover-story-list",children:[o.jsx("li",{children:"Oat drinks"}),o.jsx("li",{children:"Plant-based yogurt"}),o.jsx("li",{children:"Protein bars"})]})}i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
