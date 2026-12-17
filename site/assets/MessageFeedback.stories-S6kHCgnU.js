import{r as v,j as r}from"./iframe-BD2waNhn.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-ilK428QL.js";import{B}from"./button-sQvSCoI3.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-BPX0w-GB.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BGhnP2aZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DP15izOy.js";import"./dialog-CyiRYD6_.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CQgw4HwT.js";import"./overlay-events-CX-2YK8d.js";import"./as-child-button-D-I2Jm2X.js";import"./AlertDialogTrigger-BbC-fraA.js";import"./DialogTrigger-D6B6ooNG.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./useRenderElement--alhCZoI.js";import"./useOpenInteractionType-Be2FyD-c.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BD5VG56h.js";import"./useOnMount-iKa73IdU.js";import"./useAnimationFrame-wXGdSPdm.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Ct5ltOk5.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./reason-parts-3SJbOl0o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./useTransitionStatus-BaSC4M8s.js";import"./useValueChanged-DRBKmUq5.js";import"./store-8KTvJWRm.js";import"./useButton-PN3D1Buh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DTlDAW_s.js";import"./composite-DrRmP47D.js";import"./inertValue-D1df8QvR.js";import"./usePopupHandleStore-C-t9O60c.js";import"./DialogRoot-BeGWJBBU.js";import"./x-BJE2l3q8.js";import"./createLucideIcon-PwXM0laG.js";import"./popover-R7zs_WcM.js";import"./overlay-anchored-VUYOKXst.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-DXtHpjSk.js";import"./useRender-d2jbbT91.js";import"./TooltipProvider-45sSzw6o.js";import"./safePolygon-yXvJXQSi.js";import"./useFocus-CYM-h7oz.js";import"./FloatingPortalLite-hhqiQbwy.js";import"./usePositioner-CD4wEun3.js";import"./DirectionContext-D4Hxc89L.js";import"./PopoverPopup-CLBj1bEr.js";import"./useTriggerFocusGuards-j_n4Dn9N.js";import"./useTriggerSwitchTransition-Bg4dPCGG.js";import"./useAnchoredPopupScrollLock-DZj40iCy.js";import"./ToolbarRootContext-RkxAd-V9.js";import"./PreviewCardPopup-DMV7vGlA.js";import"./use-group-length-CipufP9c.js";import"./thumbs-up-C8Qka6Jw.js";import"./ban-B6VCpNGO.js";import"./index-B8k91cqS.js";import"./Indicator-BB8yPyNY.js";import"./Button-ChaSppOF.js";import"./loader-circle-Ds-LCrPr.js";import"./index-BQtWxsvZ.js";import"./helpers-CGoQXMw2.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D777qOpF.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLIQCZEP.js";import"./scale-CEhOHa77.js";import"./flask-conical-D9Ezf3_g.js";import"./square-pen-CRf0VQTF.js";import"./index-CGAB7y6T.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
