import{j as t}from"./iframe-DLNFL_o8.js";/* empty css                      */import{N as x,T as E,a as T,L as I}from"./NutritionInfoBox-BiKGr_fQ.js";import{N as B}from"./TemplateFDA-B8YgEHgY.js";import{a as b,b as v}from"./nutrition-info-CQQ2ASsT.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CaXDUx8W.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./button-Bk-Jk3T9.js";import"./index-B8k91cqS.js";import"./slot-0I2QiHkm.js";import"./useRender-ClNN4CTJ.js";import"./useRenderElement-DQHwk9OL.js";import"./Indicator-5JH709Kl.js";import"./Button-Zfity1S6.js";import"./useButton-pbsDKlJO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DylZTG0L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Be7EBphC.js";import"./createLucideIcon-Hj_18kPi.js";import"./dropdown-menu-BTLocd8E.js";import"./menu-C-kXIIXE.js";import"./numeric-defaults-BpAJhb5R.js";/* empty css                            */import"./as-child-button-DtCAb3dR.js";import"./overlay-events-CwZ6Erku.js";import"./DirectionProvider-CQY-6QsG.js";import"./DirectionContext-CEWxU5kL.js";import"./MenuList-B5jve0HI.js";import"./useTimeout-ClTxbQpQ.js";import"./useOnMount-CXxKKdZd.js";import"./owner-CvMgaIeV.js";import"./ReactStore-BaGh-yO_.js";import"./index-D2Kc0C8N.js";import"./index-DP-Dpp26.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dy-t-7AA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./index-DIYuifnq.js";import"./with-selector-ChBtnuEC.js";import"./FloatingRootStore-BcdvgP0Z.js";import"./useOpenChangeComplete-DqlFH3FD.js";import"./useAnimationFrame-CYZe-dlQ.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BV5IGC-x.js";import"./MenuSubmenuTrigger-yOkCrXn5.js";import"./useControlled-BbeaqxtO.js";import"./useCompositeListItem-vNhBxor8.js";import"./useBaseUiId-Cseqhopy.js";import"./ToolbarRootContext-C6J0ilC1.js";import"./composite-DrRmP47D.js";import"./usePositioner-e29y-Bip.js";import"./useValueAsRef-Xl_eab5f.js";import"./safePolygon-CeF4sa6r.js";import"./useOpenInteractionType-CDnm5vUD.js";import"./useValueChanged-B-DKwdKg.js";import"./inertValue-DTwiBmmM.js";import"./CompositeList-CJmslPwv.js";import"./useTriggerSwitchTransition-CEMvBmq0.js";import"./useAnchoredPopupScrollLock-C9MJ0N2c.js";import"./getHighlightReason-B7Cq8XzN.js";import"./store-h6NNQ3sq.js";import"./useTypeahead-BZI0QHnw.js";import"./getPseudoElementBounds-C1W4JQPn.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-vO5qppyy.js";import"./useCompositeItem-CI4j6S9t.js";import"./useTriggerFocusGuards-KXJ3HGzp.js";import"./useFocus-BfGVM356.js";import"./usePopupHandleStore-BbQPrRJZ.js";import"./filter-C0DevMIi.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-D2N61iln.js";import"./input-BDYpugkS.js";import"./field-presentation-B2AzdUUu.js";/* empty css                    */import"./use-group-length-Ca0Rsj9E.js";import"./chevron-right-BgCtghXe.js";import"./circle-QOeE6N4v.js";import"./check-DbrPmKl1.js";import"./tooltip-DRGycZHM.js";/* empty css                 */import"./overlay-anchored-CujBXqY3.js";import"./TooltipProvider-BrxajKYE.js";import"./FloatingPortalLite-DPdffMOn.js";import"./PopoverPopup-C1wcPOks.js";import"./PreviewCardPopup-nsHqBFi5.js";import"./jspdf.es.min-B6_BYpPG.js";import"./Typography-DUzobYNs.js";import"./useTranslation-ks8a9mu8.js";import"./download-C0BV7aCF.js";import"./chevron-down-C1UkRT0e.js";import"./circle-alert-DvETXy4E.js";import"./helpers-DuBUz9Gk.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:r,userEvent:w,within:a}=__STORYBOOK_MODULE_TEST__,_={name:"Sample recipe",serving_size:100,serving_size_unit:"g",energy_name:"Energy",energy_amount:180,energy_unit:"kcal",other:[{name:"Total Fat",amount:4,unit:"g",daily_recommended_intake:5,is_bold:!0,level:0},{name:"Sodium",amount:120,unit:"mg",daily_recommended_intake:5,is_bold:!0,level:0},{name:"Protein",amount:8,unit:"g",daily_recommended_intake:null,is_bold:!0,level:0}]};function y({label:e,grade:o,incomplete:n,showFrame:N,downloadDisabled:D}){const f=e==="facts"?t.jsx(B,{formula:_,servingsPerContainer:2}):e==="nutri-score"?t.jsx(T,{grade:o==="unavailable"?null:o}):e==="traffic-lights"?t.jsx(E,{result:n?{...b,energy:null,missingInputs:["energy"]}:b,portionDescription:"one bowl (300 g)"}):t.jsx(x,{result:n?{...v,nutrients:[],missingInputs:["sodium"]}:v});return t.jsxs(t.Fragment,{children:[n&&(e==="traffic-lights"||e==="nutrition-info")&&t.jsx("p",{role:"status",children:"The source intentionally suppresses an incomplete label; the host supplies the missing-input explanation."}),N?t.jsx(I,{title:"Sample recipe",footerLabel:"Product label fixture",fileName:"sample-recipe",downloadDisabled:D||n,children:f}):f]})}const Et={title:"Patterns/Analysis/Nutrition Labels",component:y,subcomponents:{LabelFrame:I,NutritionLabelFDATemplate:B,NutriScoreBadge:T,TrafficLightsLabel:E,NutritionInfoBox:x},tags:["autodocs"],args:{label:"facts",grade:"C",incomplete:!1,showFrame:!0,downloadDisabled:!1},argTypes:{label:{control:"select",options:["facts","nutri-score","traffic-lights","nutrition-info"]},grade:{control:"inline-radio",options:["A","B","C","D","E","unavailable"]}},parameters:{docs:{description:{component:`Actual product label renderers and shared LabelFrame. The fixture values use the component's typed, deserialized result shapes; no backend calculation, current regulatory claim or compliance validation is implied. The authored pack graphics preserve their black/white or grade/traffic colors in both themes, independently of the surrounding application surface.

LabelFrame accepts title/fileName/children, optional footerLabel, pdcaasChecked and downloadDisabled. Its actual menu exports PNG/PDF using browser DOM capture; these stories verify the menu and disabled state, not file delivery. The frame passes pdcaasChecked only to a component child. Nutrition Facts consumes FormulaBlock plus optional servings/ingredientItems, preserving declared-name order and the backend two-percent grouping. NutriScoreBadge consumes A–E or null; null is unscored, not grade A. TrafficLightsLabel and NutritionInfoBox suppress incomplete results. Their hosts own missing-input messages, calculation and persistence. Use the report family for comparison/view modes, not duplicated label markup.`}}},render:e=>t.jsx(y,{...e})},i={},s={args:{label:"nutri-score"},play:async({canvasElement:e})=>{await r(a(e).getByTestId("nutriscore-grade-C")).toHaveAttribute("data-active","true")}},l={args:{label:"nutri-score",grade:"unavailable"},play:async({canvasElement:e})=>{await r(e.querySelector('[data-active="true"]')).not.toBeInTheDocument()}},c={args:{label:"traffic-lights"},play:async({canvasElement:e})=>{await r(a(e).getByTestId("traffic-lights-label")).toHaveAccessibleName()}},m={args:{label:"nutrition-info"},play:async({canvasElement:e})=>{await r(a(e).getByTestId("nutrition-info-sodium")).toHaveAttribute("data-rating","high")}},p={args:{label:"traffic-lights",incomplete:!0},play:async({canvasElement:e})=>{await r(a(e).queryByTestId("traffic-lights-label")).not.toBeInTheDocument()}},u={args:{label:"nutrition-info",incomplete:!0},play:async({canvasElement:e})=>{await r(a(e).queryByTestId("nutrition-info-box")).not.toBeInTheDocument()}},d={play:async({canvasElement:e})=>{const o=a(e.ownerDocument.body);await w.click(o.getByRole("button",{name:/download/i})),await r(await o.findAllByRole("menuitem")).toHaveLength(2),await w.keyboard("{Escape}")}},g={args:{downloadDisabled:!0},play:async({canvasElement:e})=>{await r(a(e).getByRole("button",{name:/download/i})).toBeDisabled()}},h={render:e=>t.jsxs("div",{className:"pf-story-stack",children:[t.jsxs("ol",{children:[t.jsx("li",{children:"Frame title and named export menu identify the source recipe."}),t.jsx("li",{children:"Real label graphics use supplied calculation results and metadata."}),t.jsx("li",{children:"Incomplete results remain suppressed; host explains missing inputs."}),t.jsx("li",{children:"Footer describes the host-selected label scheme."})]}),t.jsx(y,{...e})]})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: "nutri-score"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByTestId("nutriscore-grade-C")).toHaveAttribute("data-active", "true");
  }
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: "nutri-score",
    grade: "unavailable"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('[data-active="true"]')).not.toBeInTheDocument();
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: "traffic-lights"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByTestId("traffic-lights-label")).toHaveAccessibleName();
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "nutrition-info"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByTestId("nutrition-info-sodium")).toHaveAttribute("data-rating", "high");
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: "traffic-lights",
    incomplete: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("traffic-lights-label")).not.toBeInTheDocument();
  }
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: "nutrition-info",
    incomplete: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByTestId("nutrition-info-box")).not.toBeInTheDocument();
  }
}`,...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement.ownerDocument.body);
    await userEvent.click(c.getByRole("button", {
      name: /download/i
    }));
    await expect(await c.findAllByRole("menuitem")).toHaveLength(2);
    await userEvent.keyboard("{Escape}");
  }
}`,...d.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    downloadDisabled: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("button", {
      name: /download/i
    })).toBeDisabled();
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-story-stack">
      <ol>
        <li>Frame title and named export menu identify the source recipe.</li>
        <li>
          Real label graphics use supplied calculation results and metadata.
        </li>
        <li>
          Incomplete results remain suppressed; host explains missing inputs.
        </li>
        <li>Footer describes the host-selected label scheme.</li>
      </ol>
      <NutritionLabelsExample {...args} />
    </div>
}`,...h.parameters?.docs?.source}}};const Tt=["Playground","NutriScore","Unscored","TrafficLights","NutritionInfo","IncompleteTrafficLights","IncompleteNutritionInfo","ExportMenu","DisabledExport","Anatomy"];export{h as Anatomy,g as DisabledExport,d as ExportMenu,u as IncompleteNutritionInfo,p as IncompleteTrafficLights,s as NutriScore,m as NutritionInfo,i as Playground,c as TrafficLights,l as Unscored,Tt as __namedExportsOrder,Et as default};
