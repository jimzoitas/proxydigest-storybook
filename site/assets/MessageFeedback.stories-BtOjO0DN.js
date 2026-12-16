import{r as v,j as r}from"./iframe-IrDTGiWi.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-yrT_PUa_.js";import{B}from"./button-CHudvXcI.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DbUqkjWf.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BAQJ1Ae9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BGUY67xX.js";import"./dialog-B5YM6lUV.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BbXHAuF4.js";import"./overlay-events-CQ7q02wP.js";import"./as-child-button-AMzLCYgW.js";import"./AlertDialogTrigger-BJIKY65u.js";import"./DialogTrigger-C9QD30d9.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./useRenderElement-CPCQbTbF.js";import"./useOpenInteractionType-BM37SVmV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BgI6cLjt.js";import"./useOnMount-Dflp9aT-.js";import"./useAnimationFrame-DMVsKf-k.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DYGbkr1B.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./reason-parts-bZI5Q683.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./useValueAsRef-CX8Ga49Y.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./useTransitionStatus-BW4SZMFc.js";import"./useValueChanged-BOG0-026.js";import"./store-C1iqk8lW.js";import"./useButton-CXhKe4zg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BFHsJs3M.js";import"./composite-DrRmP47D.js";import"./inertValue-BEwELs3w.js";import"./usePopupHandleStore-DnbHAuSM.js";import"./DialogRoot-IhtgeLtI.js";import"./x-DSRiWklO.js";import"./createLucideIcon-CDeiKUBa.js";import"./popover-08mcTCM4.js";import"./overlay-anchored-BG0hUrp3.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-DVk4Api8.js";import"./useRender-DPN7cyCy.js";import"./TooltipProvider-BUjVtlIx.js";import"./safePolygon-znpFOq1d.js";import"./useFocus-ChT9OXDI.js";import"./FloatingPortalLite-BJiu6RnC.js";import"./usePositioner-DywVRy8_.js";import"./DirectionContext-C60_knaI.js";import"./PopoverPopup-DDFBVt3y.js";import"./useTriggerFocusGuards-DyiL0Llu.js";import"./useTriggerSwitchTransition-D2dtmrI1.js";import"./useAnchoredPopupScrollLock-DNqjXG5z.js";import"./ToolbarRootContext-C5NyGTv8.js";import"./PreviewCardPopup-924Jksgt.js";import"./use-group-length-TqeqneAS.js";import"./thumbs-up-D2iOYmuI.js";import"./ban-D-JOvcwU.js";import"./index-B8k91cqS.js";import"./Indicator-BF4n60DR.js";import"./Button-BWLdQl3K.js";import"./loader-circle-B-5C-GSg.js";import"./index-BQtWxsvZ.js";import"./helpers-CxnY_FLH.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CI5Z6yCw.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CaG2BVhf.js";import"./scale-BkwUgPOi.js";import"./flask-conical-Cs8Q-OOm.js";import"./square-pen-DqZby07X.js";import"./index-D3XRwXPw.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
