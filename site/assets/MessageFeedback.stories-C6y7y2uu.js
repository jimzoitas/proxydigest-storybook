import{r as v,j as r}from"./iframe-AF4kJqu_.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-D-ME7C3d.js";import{B}from"./button-DcyjcVEF.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-Bp5DlJxv.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CHuA8ep5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DDt-m3jY.js";import"./dialog-BV6ojlRR.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-2N37iubw.js";import"./overlay-events-BCXdlWe2.js";import"./as-child-button-BApS6lXV.js";import"./AlertDialogTrigger-s0FXYrCS.js";import"./DialogTrigger-BOyUuHe_.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./useRenderElement-CePFMshw.js";import"./useOpenInteractionType-Ck5cYTnX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-cIPUXDOr.js";import"./useOnMount-BozFzCOn.js";import"./useAnimationFrame-Dok3afgw.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DTJ276Gr.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./reason-parts-DrmVkHel.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./useValueAsRef-BmRHuvwe.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./useTransitionStatus-B3tct9_w.js";import"./useValueChanged-D2tqD1QZ.js";import"./store-H3Yt2u8L.js";import"./useButton-CdyLbwzB.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D0trDaS2.js";import"./composite-DrRmP47D.js";import"./inertValue-DzAA6vhM.js";import"./usePopupHandleStore-DFbUcDRj.js";import"./DialogRoot-Cw2XuI1d.js";import"./x-DcNM-84_.js";import"./createLucideIcon-7ofEo0Wx.js";import"./popover-CtFxDZUQ.js";import"./overlay-anchored-D1EpDjHc.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BuyekP_G.js";import"./useRender-tzuM8g60.js";import"./TooltipProvider-DMXQbBZk.js";import"./safePolygon-BRgwKIJq.js";import"./useFocus-CCdP0r9U.js";import"./FloatingPortalLite-DckKG-34.js";import"./usePositioner-BRadm5rf.js";import"./DirectionContext-BZ2gYeFV.js";import"./PopoverPopup-DGuGdaU8.js";import"./useTriggerFocusGuards-Caac9dkf.js";import"./useTriggerSwitchTransition-8c2Rt1ji.js";import"./useAnchoredPopupScrollLock-D7QI2a96.js";import"./ToolbarRootContext-2V4acI_s.js";import"./PreviewCardPopup-D6qfvEpX.js";import"./use-group-length-BqiPHGJD.js";import"./thumbs-up-BSYfg8AG.js";import"./ban-DuVkRe8l.js";import"./index-B8k91cqS.js";import"./Indicator-CDDTd32S.js";import"./Button-C5SGN91Z.js";import"./loader-circle-JQaY29g6.js";import"./index-BQtWxsvZ.js";import"./helpers-C9vkiX4k.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-ImzF5nCO.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CheTxkCo.js";import"./scale-DLXRCLiJ.js";import"./flask-conical-CgcBKb0D.js";import"./square-pen-D8DYPuoX.js";import"./index-CYX22cGl.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
