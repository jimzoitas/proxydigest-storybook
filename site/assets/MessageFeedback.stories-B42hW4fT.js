import{r as v,j as r}from"./iframe-B7ew1KqZ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-B3nX25AJ.js";import{B}from"./button-DNAJtD7-.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-Ps8H_oPH.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BDpMdqkY.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CMybgLqJ.js";import"./dialog-CmfIaRi1.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CNn3uGGQ.js";import"./overlay-events-DDuv0ecU.js";import"./as-child-button-B7vEOBK8.js";import"./AlertDialogTrigger-CjLtUqlQ.js";import"./DialogTrigger-BMx28abR.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./useRenderElement-D2uyA3TO.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CfWdj98v.js";import"./useOnMount-DaL8K-Z9.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DpYD4_ve.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./reason-parts-CIvHH7Kc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./useValueAsRef-BQwSWYzE.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./useValueChanged-D1_4qTeX.js";import"./store-CSM1eWxG.js";import"./useButton-pCuP0jwg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-iw4CRLs5.js";import"./composite-DrRmP47D.js";import"./inertValue-D66w4CZ3.js";import"./usePopupHandleStore-BiU2DMko.js";import"./DialogRoot-BfjMFUsf.js";import"./x-DEYPxoLz.js";import"./createLucideIcon-Ba4d2DuS.js";import"./popover-B1YrnT5O.js";import"./overlay-anchored-BX9_E4re.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-Dn8icuH5.js";import"./useRender-BahDfjZA.js";import"./TooltipProvider-By4ahqaY.js";import"./safePolygon-UTGOJ5b4.js";import"./useFocus-LvmSPLMz.js";import"./FloatingPortalLite-B7slV6ZQ.js";import"./usePositioner-DenbNIYD.js";import"./DirectionContext-C5u2Ao2v.js";import"./PopoverPopup-CQQOlOLA.js";import"./useTriggerFocusGuards-aJ2Wfl3Z.js";import"./useTriggerSwitchTransition-BFb0bCWa.js";import"./useAnchoredPopupScrollLock-DEa911Hm.js";import"./ToolbarRootContext-D7Al92qC.js";import"./PreviewCardPopup-CTUpFhxm.js";import"./use-group-length-CAIBN1-a.js";import"./thumbs-up-BFdQtjK7.js";import"./ban-NkNWcqoy.js";import"./index-B8k91cqS.js";import"./Indicator-DLRbylsS.js";import"./Button-D7DQeYuA.js";import"./loader-circle-BWG3lhAo.js";import"./index-BQtWxsvZ.js";import"./helpers-C0lW0BVU.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-EAYcOgKn.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CI--J9KI.js";import"./scale-CnGOdW8I.js";import"./flask-conical-C04uwAuY.js";import"./square-pen-Onhtd1QJ.js";import"./index-WD6qd0jU.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
