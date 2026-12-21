import{r as v,j as r}from"./iframe-D-7bNzFQ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DpZ7TZ8X.js";import{B}from"./button-Cp9SKj3S.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-Ba8bIKR-.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-9Yy13nkd.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-UNiHhmCP.js";import"./dialog-BnHPWTjd.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BXadlFf5.js";import"./overlay-events-DCTMJg9w.js";import"./as-child-button-CgM-QRVZ.js";import"./AlertDialogTrigger-Dh3hNu8N.js";import"./DialogTrigger-DBWFH0NZ.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./useRenderElement-DZvVul5M.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-AFqO6kWS.js";import"./useOnMount-CX_fv4g4.js";import"./useAnimationFrame-i1sXnJGl.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Bk2TYOsI.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./reason-parts-CEISLJPp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./useValueAsRef-C1TJ-IiA.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./useTransitionStatus-DQ4zB358.js";import"./useValueChanged-Du7fnKRv.js";import"./store-hl5H9Bky.js";import"./useButton-CynFp1VN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-wX45ayG6.js";import"./composite-DrRmP47D.js";import"./inertValue-B00rISMg.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./DialogRoot-iSN397FS.js";import"./x-DOz2VtnZ.js";import"./createLucideIcon-DlZ9xp8i.js";import"./popover-DQ0tLNAE.js";import"./overlay-anchored-oHcua7hA.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-DzFPblhH.js";import"./useRender-84WCNqX4.js";import"./TooltipProvider-DLRnNgFH.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";import"./PopoverPopup-PTZWcY2T.js";import"./useTriggerFocusGuards-MsqbTLne.js";import"./useTriggerSwitchTransition-CfX6FYg5.js";import"./useAnchoredPopupScrollLock-B9fcsi8O.js";import"./ToolbarRootContext-P6XQA03i.js";import"./PreviewCardPopup-DNmMdJjz.js";import"./use-group-length-BLrlSJls.js";import"./thumbs-up-hoaVQjsA.js";import"./ban-Bm9uym1C.js";import"./index-B8k91cqS.js";import"./Indicator-BocAtJXF.js";import"./Button-riEBxgSm.js";import"./loader-circle-DEQQn7Lk.js";import"./index-BQtWxsvZ.js";import"./helpers-BtDJzBOO.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CZ3zum6I.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-pOmZnEcg.js";import"./scale-DlNmDjVW.js";import"./flask-conical-C5swQA3a.js";import"./square-pen-DsqnKtcb.js";import"./index-D4OVovDq.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
