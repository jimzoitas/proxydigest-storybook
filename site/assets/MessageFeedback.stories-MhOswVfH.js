import{r as v,j as r}from"./iframe-BPGouvLw.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CLRmD5kG.js";import{B}from"./button-BsVF9CRi.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-B9tr1Aet.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Ce_kPLdO.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-dYSGeNjy.js";import"./dialog-BcD_1lCf.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BeU33UMv.js";import"./overlay-events-_xRz62wh.js";import"./as-child-button-CWxBRgiG.js";import"./AlertDialogTrigger-CWHO4kq3.js";import"./DialogTrigger-DeGrhadS.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./useRenderElement-BbhTPWob.js";import"./useOpenInteractionType-ZsVARkNu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CNmWIG4t.js";import"./useOnMount-CZ9jfaz0.js";import"./useAnimationFrame-BhPbIPxK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BYxRumDQ.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./reason-parts-DeNH6qh5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-U4rjPJG0.js";import"./with-selector-DtaI40IU.js";import"./useValueAsRef-DLcJ6GLm.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CabiR0Hq.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./useTransitionStatus-DszJV1Uw.js";import"./useValueChanged-I8Bpo_Wk.js";import"./store-C0vU-cPa.js";import"./useButton-BcBEsQqy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BfYoEHC1.js";import"./composite-DrRmP47D.js";import"./inertValue-ByZ4NeJy.js";import"./usePopupHandleStore-DBGs3dai.js";import"./DialogRoot-D3ZmyZtw.js";import"./x-C6NTl93N.js";import"./createLucideIcon-CHu2mqGg.js";import"./popover-CkR-QP2j.js";import"./overlay-anchored-DH6YI3zU.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-BLBvDpcC.js";import"./useRender-u_enCu_s.js";import"./TooltipProvider-a_W4fjJQ.js";import"./safePolygon-cJhix0jm.js";import"./useFocus-r0Yl0f4W.js";import"./FloatingPortalLite-6ztb8Jtx.js";import"./usePositioner-BcQAQZrL.js";import"./DirectionContext-Cg4h4JR4.js";import"./PopoverPopup-CnarSsCq.js";import"./useTriggerFocusGuards-D2fzYlkx.js";import"./useTriggerSwitchTransition-C0OIZJzN.js";import"./useAnchoredPopupScrollLock-Ct1fBuO-.js";import"./ToolbarRootContext-Dhvwknrl.js";import"./PreviewCardPopup-BpENKyE2.js";import"./use-group-length-unjItbAq.js";import"./thumbs-up-BXFhgcx4.js";import"./ban-Hw8eKLYl.js";import"./index-B8k91cqS.js";import"./Indicator-xEeXSOjW.js";import"./Button-75kCqhTq.js";import"./loader-circle-CyMFB_H_.js";import"./index-BQtWxsvZ.js";import"./helpers-DTMMOk94.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CWxYYgvB.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CnYm86sb.js";import"./scale-H3ENi6gM.js";import"./flask-conical-D5pOo8VK.js";import"./square-pen-C4sIDtLV.js";import"./index-B6B9rowK.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
