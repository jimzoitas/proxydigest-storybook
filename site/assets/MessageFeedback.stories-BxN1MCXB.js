import{r as v,j as r}from"./iframe-CxMNS0z3.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-C7UacZO6.js";import{B}from"./button-BQiQIkqe.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-Cmi5iQCa.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DD8XElyx.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CkLhSR3V.js";import"./dialog-maFAiixY.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D-OM7d_M.js";import"./overlay-events-DOmGMzdx.js";import"./as-child-button-BqGqYeNy.js";import"./AlertDialogTrigger-DHCjzL04.js";import"./DialogTrigger-CqsJpNiU.js";import"./useIsoLayoutEffect-B2xhW-0j.js";import"./useRenderElement-CgYAsuUV.js";import"./useOpenInteractionType-DiW4U81R.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DMUjiaUI.js";import"./useOnMount-WXmU5W0J.js";import"./useAnimationFrame-DXcfQs-b.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DhIgWMua.js";import"./index-ChcImvTB.js";import"./index-Bngh0eIE.js";import"./reason-parts-qUYcxbDA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D8oP--6Y.js";import"./with-selector-Gz6l-z8w.js";import"./useValueAsRef-BdGTOPDv.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-bM7EO3w8.js";import"./useOpenChangeComplete-BeeZAv_n.js";import"./useTransitionStatus-CKY99hN-.js";import"./useValueChanged-DP45LKBw.js";import"./store-Dv-0Ud73.js";import"./useButton-DGiXYbLq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-8hmoI5rs.js";import"./composite-DrRmP47D.js";import"./inertValue-Cq6e9KXu.js";import"./usePopupHandleStore-86xTFU0y.js";import"./DialogRoot-CpTsVgIQ.js";import"./x-DiDsdqyI.js";import"./createLucideIcon-BsY0jMre.js";import"./popover-D2mua7z0.js";import"./overlay-anchored-Ba_1V9e-.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-BHO6e7tX.js";import"./useRender-CYjk-AYB.js";import"./TooltipProvider-BR_qI9so.js";import"./safePolygon-DhurTLNN.js";import"./useFocus-K0-XQ60Z.js";import"./FloatingPortalLite-cICV-_R-.js";import"./usePositioner-BZ-KSxyM.js";import"./DirectionContext-BI67QbEh.js";import"./PopoverPopup-Bcv8R_OS.js";import"./useTriggerFocusGuards-BbyHrLRU.js";import"./useTriggerSwitchTransition-9Oi0HNY9.js";import"./useAnchoredPopupScrollLock-n2-Xu38f.js";import"./ToolbarRootContext-DMPz2yG4.js";import"./PreviewCardPopup-BAB5D6hB.js";import"./use-group-length-DuQJCjg9.js";import"./thumbs-up-DPM3JIC0.js";import"./ban-oo6GpZQF.js";import"./index-B8k91cqS.js";import"./Indicator-BmIJK1Qa.js";import"./Button-D9A7k9aL.js";import"./loader-circle-DXuQekBy.js";import"./index-BQtWxsvZ.js";import"./helpers-B3v5Lext.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-B8DU-BdC.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BKzJ5ii5.js";import"./scale-BBhsMyEG.js";import"./flask-conical-D-fwKNc0.js";import"./square-pen-C-E81_aL.js";import"./index-CNry91_W.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
