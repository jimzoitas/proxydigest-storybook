import{r as v,j as r}from"./iframe-s0aXOyGa.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BaLobZ_K.js";import{B}from"./button-Cv_eeR3C.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-Cm3_ZZRA.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DTURnGLe.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-EK6J8QDO.js";import"./dialog-BrFNYZDr.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Quma3weS.js";import"./overlay-events-Buc75QKg.js";import"./as-child-button-DegUXcMs.js";import"./AlertDialogTrigger-BVdsv5ol.js";import"./DialogTrigger-Bk39lbaa.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./useRenderElement-eKtv2XOk.js";import"./useOpenInteractionType-BNVe_Dpx.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CMWV3kfb.js";import"./useOnMount-FUZjrhRB.js";import"./useAnimationFrame-2YZ3o4py.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-COIWVoUF.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./reason-parts-7M7vSnFK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./useValueAsRef-xkGhhc4t.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./useTransitionStatus-Cq59CUAE.js";import"./useValueChanged-C0C-CI90.js";import"./store-1DBvrw29.js";import"./useButton-X21k1q-e.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-cydhWesF.js";import"./composite-DrRmP47D.js";import"./inertValue-DGsSJVuq.js";import"./usePopupHandleStore-CSbYezSx.js";import"./DialogRoot-z7vYbN11.js";import"./x-D9W4TENx.js";import"./createLucideIcon-CNdy6lwZ.js";import"./popover-CCowjWY6.js";import"./overlay-anchored-CC6Hu5TG.js";import"./numeric-defaults-DQKumqOc.js";import"./slot-CtcfsGYX.js";import"./useRender-BGf7BM8w.js";import"./TooltipProvider-CyqX8u2a.js";import"./safePolygon-_EdP64VE.js";import"./useFocus-eKrrJ1xd.js";import"./FloatingPortalLite-CC0-bAS1.js";import"./usePositioner-yIYLBoX3.js";import"./DirectionContext-Cds2vXuv.js";import"./PopoverPopup-CV8rI-TC.js";import"./useTriggerFocusGuards-DOi_FWLa.js";import"./useTriggerSwitchTransition-D_0greTy.js";import"./useAnchoredPopupScrollLock-zABrTGnP.js";import"./ToolbarRootContext-D92puhkf.js";import"./PreviewCardPopup-BchRDPSC.js";import"./use-group-length-DJ6abP-W.js";import"./thumbs-up-DHIHLr-j.js";import"./ban-BTOrinYH.js";import"./index-B8k91cqS.js";import"./Indicator-BWuXiM9I.js";import"./Button-Kd4zyDI8.js";import"./loader-circle-BI5IhxT2.js";import"./index-BQtWxsvZ.js";import"./helpers-Dr542ePM.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CBlW-47b.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BozvLu6s.js";import"./scale-CCzS8kTM.js";import"./flask-conical-CbqnaEpC.js";import"./square-pen-D0F1FWqO.js";import"./index-BZlxN3GW.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const dt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,dt as __namedExportsOrder,mt as default};
