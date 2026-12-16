import{r as v,j as r}from"./iframe-8giiUca0.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DRLGt7fZ.js";import{B}from"./button-DEp4WlBV.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-ay0UOAsI.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Cj0cupuf.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C4_gk7L3.js";import"./dialog-Bx3OQOmU.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DXk6lao6.js";import"./overlay-events-D5oTNYUj.js";import"./as-child-button-C5EOo_-A.js";import"./AlertDialogTrigger-C1D8346p.js";import"./DialogTrigger-DtWAz43P.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./useRenderElement-D871uJlz.js";import"./useOpenInteractionType-0cRJHwuN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CiOKA0Ow.js";import"./useOnMount-f8jPDTbI.js";import"./useAnimationFrame-BN2mE4s4.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-D_jgBNT6.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./reason-parts-DwrMxe_0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./useTransitionStatus-D-9MVNkT.js";import"./useValueChanged-B_kPolvw.js";import"./store-CQQCkQ3M.js";import"./useButton-Dltlc5pp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DEDWg-gg.js";import"./composite-DrRmP47D.js";import"./inertValue-BPCpLSM2.js";import"./usePopupHandleStore-DN6nhIYI.js";import"./DialogRoot-Bqbwnw5Y.js";import"./x-ChniEzhR.js";import"./createLucideIcon-DLX_PaVS.js";import"./popover-D2wmW-g-.js";import"./overlay-anchored-aE-okA7T.js";import"./numeric-defaults-wITmVIrV.js";import"./slot-27NY2WGb.js";import"./useRender-7qcEVVOd.js";import"./TooltipProvider-Dsee6Lul.js";import"./safePolygon-BMko0zK9.js";import"./useFocus-DFQsOQV6.js";import"./FloatingPortalLite-CClgXSJp.js";import"./usePositioner-DeEWtE75.js";import"./DirectionContext-CTx26Nb_.js";import"./PopoverPopup-Bw9vH1-O.js";import"./useTriggerFocusGuards-DfGEweRa.js";import"./useTriggerSwitchTransition-BkemYK7G.js";import"./useAnchoredPopupScrollLock-Otx8BCOV.js";import"./ToolbarRootContext-DN3yprNd.js";import"./PreviewCardPopup-wKQQsJPC.js";import"./use-group-length-D1BThEj3.js";import"./thumbs-up-C0YV-qEs.js";import"./ban-DdrIZmT2.js";import"./index-B8k91cqS.js";import"./Indicator-D0SpAe-x.js";import"./Button-CnTbqqkM.js";import"./loader-circle-BfLcYm-7.js";import"./index-BQtWxsvZ.js";import"./helpers-CKnbq4-n.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BatATAzy.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-B8Zr48vc.js";import"./scale-RcMVp7tE.js";import"./flask-conical-uQBbht-1.js";import"./square-pen-CSLVM50L.js";import"./index-DdMRPZQR.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
