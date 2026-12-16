import{r as v,j as r}from"./iframe-snrmB4nh.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-D9rFNlGf.js";import{B}from"./button-DqK0lhm2.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-C7QKw3qT.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DaV_h1DU.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CTgTGYca.js";import"./dialog-Du59aR1h.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BK0qofUO.js";import"./overlay-events-kmsJrsmx.js";import"./as-child-button-CMqh-22x.js";import"./AlertDialogTrigger-BjdCbBWs.js";import"./DialogTrigger-HrOkhOOE.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./useRenderElement-BMqBeobL.js";import"./useOpenInteractionType-Djpn7YY9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BBQymEmj.js";import"./useOnMount-DDNdZcNC.js";import"./useAnimationFrame-D51Dap7G.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CoYVv9W-.js";import"./index-CRwRjB5t.js";import"./index-BoHotjR1.js";import"./reason-parts-DZjOfIx7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-vjcbC3Vq.js";import"./with-selector-D4gKcW_y.js";import"./useValueAsRef-xzBFxz3Q.js";import"./FloatingRootStore-ev8v7zzF.js";import"./useOpenChangeComplete-8_2FpptF.js";import"./useTransitionStatus-BVZuZOle.js";import"./useValueChanged-B-WYrg0W.js";import"./store-CTYNcLWf.js";import"./useButton-DmX1Tacp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DGqih4xV.js";import"./composite-DrRmP47D.js";import"./inertValue-CcXPAfmw.js";import"./usePopupHandleStore-D53L32OC.js";import"./DialogRoot-ChrAtj9X.js";import"./x-DYBW5svR.js";import"./createLucideIcon-DuQp4mt0.js";import"./popover-DYBQnZAO.js";import"./overlay-anchored-T5MBsLUs.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-CyUd_LR4.js";import"./useRender-oz-3--eE.js";import"./TooltipProvider-C5_60GmH.js";import"./safePolygon-D1J0rEKB.js";import"./useFocus-BmOpTAs9.js";import"./FloatingPortalLite-DTH5wfu0.js";import"./usePositioner-BiH-K8TK.js";import"./DirectionContext-DfNlpfU_.js";import"./PopoverPopup-CLaAloVf.js";import"./useTriggerFocusGuards-bRWcsg0W.js";import"./useTriggerSwitchTransition-raJ-L0-N.js";import"./useAnchoredPopupScrollLock-DC-M0TC3.js";import"./ToolbarRootContext-CANSYYyI.js";import"./PreviewCardPopup-BTMwitND.js";import"./use-group-length-DfMnM0fO.js";import"./thumbs-up-BCa8uNMw.js";import"./ban-DjjLW0oP.js";import"./index-B8k91cqS.js";import"./Indicator-oosZYB5g.js";import"./Button-D4un3TI7.js";import"./loader-circle-DayO175s.js";import"./index-BQtWxsvZ.js";import"./helpers-DUDITXua.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BhTfD5VZ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-f3jZMN_Q.js";import"./scale-PGFjrnli.js";import"./flask-conical-BdmoPIuZ.js";import"./square-pen-DhAtI0rc.js";import"./index-DT6LA2Gi.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
