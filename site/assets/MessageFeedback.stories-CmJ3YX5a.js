import{r as v,j as r}from"./iframe-BHP41e6Z.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-C-MRIGay.js";import{B}from"./button-LRJUmEUW.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-D4bwn-Ij.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BAcFeI2Y.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BDffA2jz.js";import"./dialog-BOecJ57e.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-01-1-gIp.js";import"./overlay-events-Cy2SnAsb.js";import"./as-child-button-CLsK-U5q.js";import"./AlertDialogTrigger-BNUXcoW6.js";import"./DialogTrigger--FZCpMDa.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./useRenderElement-BpDgQ2Ct.js";import"./useOpenInteractionType-CUgRgRuV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-lsrBBn2g.js";import"./useOnMount-BPukspc2.js";import"./useAnimationFrame-duA6_gl2.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BxdygR9F.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./reason-parts-DPD_SZyP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BlbJFP6v.js";import"./with-selector-DAVCF3wE.js";import"./useValueAsRef-BAFhnrpM.js";import"./FloatingRootStore-B8_0QEkD.js";import"./useOpenChangeComplete-Db237hn9.js";import"./useTransitionStatus-DoBypzlx.js";import"./useValueChanged-ggE05IY-.js";import"./store-CTAsYmxU.js";import"./useButton-DV9aMcys.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DlZ0oH-V.js";import"./composite-DrRmP47D.js";import"./inertValue-C8F4Kya6.js";import"./usePopupHandleStore-I9IdUk0t.js";import"./DialogRoot-BTxJrxZj.js";import"./x-BpYIqZ5B.js";import"./createLucideIcon-DVLYCS-m.js";import"./popover-BNCgEi7R.js";import"./overlay-anchored-D7u10RiG.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-BRNFGvdB.js";import"./useRender-D7hYff43.js";import"./TooltipProvider-BYFbn248.js";import"./safePolygon-BaUWnel2.js";import"./useFocus-CZMsIGdv.js";import"./FloatingPortalLite-DJKjsgbt.js";import"./usePositioner-BDZA-iD8.js";import"./DirectionContext-BnpjiFtX.js";import"./PopoverPopup-C02huV2e.js";import"./useTriggerFocusGuards-Cc0hbdua.js";import"./useTriggerSwitchTransition-C2KFThx1.js";import"./useAnchoredPopupScrollLock-Dvj0biuW.js";import"./ToolbarRootContext-CZTcGbMr.js";import"./PreviewCardPopup-D5fBhAnq.js";import"./use-group-length-fM8tyUXi.js";import"./thumbs-up-Be7kK6De.js";import"./ban-DJcH6mgb.js";import"./index-B8k91cqS.js";import"./Indicator-B_UcDw1E.js";import"./Button-vTUaWnex.js";import"./loader-circle-C5j9RVd8.js";import"./index-BQtWxsvZ.js";import"./helpers-BnTogvO1.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BCnMtsY8.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-nC2GZRrD.js";import"./scale-CHShiWnM.js";import"./flask-conical-B2EmBcMg.js";import"./square-pen-DcMJP0Xi.js";import"./index-CCyXasw2.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
