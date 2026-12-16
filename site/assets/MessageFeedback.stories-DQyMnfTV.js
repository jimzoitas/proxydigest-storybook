import{r as v,j as r}from"./iframe--tQF9L0Q.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DEXTKG67.js";import{B}from"./button-DsyJzKuW.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-CWHrlzSS.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CCrobMtg.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BWAfScSU.js";import"./dialog-DsSfvRCE.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DNUO1KSd.js";import"./overlay-events-M_UiAYJI.js";import"./as-child-button-BRIK1qJO.js";import"./AlertDialogTrigger-CcBlk-vN.js";import"./DialogTrigger-DyL_E4KH.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useRenderElement-DoyzuBCm.js";import"./useOpenInteractionType-SNoeGs7C.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BVc6vdA_.js";import"./useOnMount-cEvhoCqE.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DTLGyVN7.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./reason-parts-WXlEnI3Y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./useValueAsRef-BtZ-J0NF.js";import"./FloatingRootStore-B7dpRLTW.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./useTransitionStatus-B48Rk3-o.js";import"./useValueChanged-DeYQTMtY.js";import"./store-D2E6d0Z0.js";import"./useButton-CfoydsCM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-k_fz_SQe.js";import"./composite-DrRmP47D.js";import"./inertValue-B2aEd7f7.js";import"./usePopupHandleStore-CPkV9M5j.js";import"./DialogRoot-2A7kvWDF.js";import"./x-ezQOg0rp.js";import"./createLucideIcon-uVY4LbOK.js";import"./popover-5VSTCTYf.js";import"./overlay-anchored-CAgGehdj.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-DmU2S21H.js";import"./useRender-D4ymGN2Y.js";import"./TooltipProvider-CaKY2so7.js";import"./safePolygon-BEMCFqYs.js";import"./useFocus-8NhVPH34.js";import"./FloatingPortalLite-N2EMdS9x.js";import"./usePositioner-CBe7j8oy.js";import"./DirectionContext-xm8TjQ1k.js";import"./PopoverPopup-sTdw_RLl.js";import"./useTriggerFocusGuards-C2OuZgtC.js";import"./useTriggerSwitchTransition-DM_zOmpz.js";import"./useAnchoredPopupScrollLock-Bjpp85eN.js";import"./ToolbarRootContext-BuAIxtHf.js";import"./PreviewCardPopup-C0PjLTXM.js";import"./use-group-length-BRptrIju.js";import"./thumbs-up-C_FrhmtV.js";import"./ban-BHph3xfv.js";import"./index-B8k91cqS.js";import"./Indicator-DjJsjI_H.js";import"./Button-DaUgu42T.js";import"./loader-circle-CAsEVwO2.js";import"./index-BQtWxsvZ.js";import"./helpers-UAYWsgl7.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Brsg8HRt.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-LoRsPxoL.js";import"./scale-BK8ay_et.js";import"./flask-conical-BBHnBHNj.js";import"./square-pen-BuOKaB3E.js";import"./index-BU_0D003.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
