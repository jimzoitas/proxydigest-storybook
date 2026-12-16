import{r as v,j as r}from"./iframe-BCOvUPOl.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-wFK4SXVx.js";import{B}from"./button-6JbsZtpC.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-GTMAE1hz.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-B8mRGN8h.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-_fWUoS8k.js";import"./dialog-BNICuvYL.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CDUuvYMb.js";import"./overlay-events-Cb5Rl2Cp.js";import"./as-child-button-BlpFGoug.js";import"./AlertDialogTrigger-BiyhRGJh.js";import"./DialogTrigger-BS60zYLV.js";import"./useIsoLayoutEffect-BfeeZ0cz.js";import"./useRenderElement-D4mjL44Y.js";import"./useOpenInteractionType-qLOkdt5g.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DnLln9hq.js";import"./useOnMount-DQ-4ceYv.js";import"./useAnimationFrame-BzniOIrg.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-hRAimSMX.js";import"./index-HMjhDYT-.js";import"./index-Kd67dJ_k.js";import"./reason-parts-D2wh1ym1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CVN2T5VX.js";import"./with-selector-Cmy6GW9-.js";import"./useValueAsRef-Dqk9hudp.js";import"./FloatingRootStore-ZsRmaBrF.js";import"./useOpenChangeComplete-CuKiJsiB.js";import"./useTransitionStatus-CndqyST6.js";import"./useValueChanged-OfWcxJeF.js";import"./store-jqR0BDrY.js";import"./useButton-ZppoeupD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-GDb0csOU.js";import"./composite-DrRmP47D.js";import"./inertValue-E96W_XNT.js";import"./usePopupHandleStore-DApf2zSB.js";import"./DialogRoot-UuUy92pn.js";import"./x-CP0rXdUY.js";import"./createLucideIcon-DSRp39It.js";import"./popover-CCEGWfPo.js";import"./overlay-anchored-DogfLQOx.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-Di6MeGLa.js";import"./useRender-B1h87hwA.js";import"./TooltipProvider-BrtEjF58.js";import"./safePolygon-x0r725IX.js";import"./useFocus-_virB6tS.js";import"./FloatingPortalLite-CvZ_relB.js";import"./usePositioner-BZXEpORW.js";import"./DirectionContext-C-jqksko.js";import"./PopoverPopup-BjBKHCBn.js";import"./useTriggerFocusGuards-BO0gXX5M.js";import"./useTriggerSwitchTransition-Cn8g0r_V.js";import"./useAnchoredPopupScrollLock-DCxz05Tu.js";import"./ToolbarRootContext-CkyCxEEu.js";import"./PreviewCardPopup-CCZUcUV1.js";import"./use-group-length-D3tN4HAo.js";import"./thumbs-up-BzGYHKSD.js";import"./ban-DNkvYzH6.js";import"./index-B8k91cqS.js";import"./Indicator-BAiLdsJu.js";import"./Button-DIGeykCk.js";import"./loader-circle-CkSkzR1k.js";import"./index-BQtWxsvZ.js";import"./helpers-DmzNbjhz.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D4zZG3Rs.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Ba2c06Vv.js";import"./scale-CFJVYh9I.js";import"./flask-conical-CUn82Cff.js";import"./square-pen-CFPtS1af.js";import"./index-DxH5halv.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
