import{r as v,j as r}from"./iframe-CC4xfohG.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-Cny1t6qK.js";import{B}from"./button-BC_jZxHf.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-oClJ6eQW.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-pJvLy1ZZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-xGelNJbn.js";import"./dialog-CxyA_FzE.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DpPijF8Q.js";import"./overlay-events-BHyEzgiZ.js";import"./as-child-button-CRSb1gvM.js";import"./AlertDialogTrigger-uHr3Bx2J.js";import"./DialogTrigger-BJCuKqxh.js";import"./useIsoLayoutEffect-9ajZI-5L.js";import"./useRenderElement-BTdmyhq1.js";import"./useOpenInteractionType-D16Djopo.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DlfsRdaP.js";import"./useOnMount-B9tgddWb.js";import"./useAnimationFrame-CjjaNLBO.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DVqt8icx.js";import"./index-C4lG6a2W.js";import"./index-uttTCJnH.js";import"./reason-parts-Bi7F3qgA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-B9VHqPon.js";import"./with-selector-DyxRs6m3.js";import"./useValueAsRef-BSn1UjNr.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CZAmufsi.js";import"./useOpenChangeComplete-BYymFVSQ.js";import"./useTransitionStatus-DttD-Ajk.js";import"./useValueChanged-B8t_zLF8.js";import"./store-DsP28VA9.js";import"./useButton-Dw8X9zKd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DAqsHjBI.js";import"./composite-DrRmP47D.js";import"./inertValue-Dt1uCQPP.js";import"./usePopupHandleStore-BdoqzKKB.js";import"./DialogRoot-GQJ87p4t.js";import"./x-DeK8S5zS.js";import"./createLucideIcon-CUqdYjQb.js";import"./popover-BKEpzxU2.js";import"./overlay-anchored-BGRJNjja.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-DXOaRdON.js";import"./useRender-1KxjkAnE.js";import"./TooltipProvider-DlVUhOlo.js";import"./safePolygon-Bnc0K67E.js";import"./useFocus-BXx8PWBV.js";import"./FloatingPortalLite-YQS5g8ig.js";import"./usePositioner-bVtniPRO.js";import"./DirectionContext-51BaePZU.js";import"./PopoverPopup-JTTTBomT.js";import"./useTriggerFocusGuards-BJF2DLUD.js";import"./useTriggerSwitchTransition-C6NColXc.js";import"./useAnchoredPopupScrollLock-B9bQw3tA.js";import"./ToolbarRootContext-DcIy_tKr.js";import"./PreviewCardPopup-CnUsBHln.js";import"./use-group-length-8RtZHRrw.js";import"./thumbs-up-VXPOj6vb.js";import"./ban-2udhdtmq.js";import"./index-B8k91cqS.js";import"./Indicator-DSb2X4Bo.js";import"./Button-CMmkNoZh.js";import"./loader-circle-CcnsheQS.js";import"./index-BQtWxsvZ.js";import"./helpers-Db3WKfiE.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CgCucBkz.js";import"./schemas-C5jySIcZ.js";import"./scale-ERVD2vCZ.js";import"./flask-conical-CnjAWTLU.js";import"./square-pen-qpw8blg_.js";import"./index-CJGI9wRA.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const ct={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const pt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,pt as __namedExportsOrder,ct as default};
