import{j as t}from"./iframe-_56X44Hs.js";/* empty css                      */import{N as x,T as E,a as T,L as I}from"./NutritionInfoBox-rFzu4VUe.js";import{N as B}from"./TemplateFDA-DcwtEjVS.js";import{a as b,b as v}from"./nutrition-info-CQQ2ASsT.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DHcvhbOI.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./button-D60qO0D7.js";import"./index-B8k91cqS.js";import"./slot-C7xIrYtu.js";import"./useRender-CKPx4Mo2.js";import"./useRenderElement-CciWZo2i.js";import"./Indicator-Cq4776vn.js";import"./Button-Drc50tda.js";import"./useButton-B7kTyOtu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Da_oLy_c.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Bcg0gLrj.js";import"./createLucideIcon-7ScmQdiu.js";import"./dropdown-menu-DBFWXHmh.js";import"./menu-D0H8QksD.js";import"./numeric-defaults-CmUSL4q5.js";/* empty css                            */import"./as-child-button-BqMbgzhs.js";import"./overlay-events-GoUfqAPT.js";import"./DirectionProvider-DHPBPENE.js";import"./DirectionContext-BSTFnwRP.js";import"./MenuList-DfQhlMMv.js";import"./useTimeout--C7fZTn_.js";import"./useOnMount-ClkAGJZC.js";import"./owner-CvMgaIeV.js";import"./ReactStore-eHXzSb3z.js";import"./index-DGhs7yDi.js";import"./index-VeCSKjXa.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DurYuqzJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./index-CPMcSHv5.js";import"./with-selector-DfPJafmd.js";import"./FloatingRootStore-BRHKexKJ.js";import"./useOpenChangeComplete-VP6subOx.js";import"./useAnimationFrame-BiNgyYES.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQgP_OjF.js";import"./MenuSubmenuTrigger-C5598rIA.js";import"./useControlled-BU8eHQBn.js";import"./useCompositeListItem-CjvWyHrm.js";import"./useBaseUiId-zgs9yxdm.js";import"./ToolbarRootContext-_ksP5ewP.js";import"./composite-DrRmP47D.js";import"./usePositioner-WSIrxdQK.js";import"./useValueAsRef-9rKS0uL_.js";import"./safePolygon-Ds_rrs1q.js";import"./useOpenInteractionType-luVucKG8.js";import"./useValueChanged-HEK9YlTT.js";import"./inertValue-BiaxdMnb.js";import"./CompositeList-CvwKzuOM.js";import"./useTriggerSwitchTransition-CFQotKzh.js";import"./useAnchoredPopupScrollLock-Bgnut9fU.js";import"./getHighlightReason-Dvm0IK2E.js";import"./store-zbUAYGh1.js";import"./useTypeahead-Cf8rIKo6.js";import"./getPseudoElementBounds-B0FU7V8q.js";import"./serializeValue-B8e3iXO-.js";import"./CompositeItem-BOKNSOlC.js";import"./useCompositeItem-DctSFVf9.js";import"./useTriggerFocusGuards-BJBXi-x4.js";import"./useFocus-BbZrdfp5.js";import"./usePopupHandleStore-OpmqdgWh.js";import"./filter-r9FszoJX.js";import"./stringifyLocale-BMPUsiav.js";import"./Separator-CzbFa1O6.js";import"./input-BPNltuMy.js";import"./field-presentation-BnB5_9Rj.js";/* empty css                    */import"./use-group-length-1kZ0DaOY.js";import"./chevron-right-ClKQSuD6.js";import"./circle-Du1gWj3X.js";import"./check-rZtBOOdX.js";import"./tooltip-CI4Cy1RW.js";/* empty css                 */import"./overlay-anchored-BsuD_CYm.js";import"./TooltipProvider-CXTiPFR2.js";import"./FloatingPortalLite-CIEH7z7H.js";import"./PopoverPopup-DlhuC5sL.js";import"./PreviewCardPopup-BK-TkrDN.js";import"./jspdf.es.min-SzszUd-6.js";import"./Typography-D2vqCMzG.js";import"./useTranslation-BE2yY5cV.js";import"./download-MNYXyPeK.js";import"./chevron-down-DWjHUuAg.js";import"./circle-alert-ClTW64SA.js";import"./helpers-P5JEy7f-.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:r,userEvent:w,within:a}=__STORYBOOK_MODULE_TEST__,_={name:"Sample recipe",serving_size:100,serving_size_unit:"g",energy_name:"Energy",energy_amount:180,energy_unit:"kcal",other:[{name:"Total Fat",amount:4,unit:"g",daily_recommended_intake:5,is_bold:!0,level:0},{name:"Sodium",amount:120,unit:"mg",daily_recommended_intake:5,is_bold:!0,level:0},{name:"Protein",amount:8,unit:"g",daily_recommended_intake:null,is_bold:!0,level:0}]};function y({label:e,grade:o,incomplete:n,showFrame:N,downloadDisabled:D}){const f=e==="facts"?t.jsx(B,{formula:_,servingsPerContainer:2}):e==="nutri-score"?t.jsx(T,{grade:o==="unavailable"?null:o}):e==="traffic-lights"?t.jsx(E,{result:n?{...b,energy:null,missingInputs:["energy"]}:b,portionDescription:"one bowl (300 g)"}):t.jsx(x,{result:n?{...v,nutrients:[],missingInputs:["sodium"]}:v});return t.jsxs(t.Fragment,{children:[n&&(e==="traffic-lights"||e==="nutrition-info")&&t.jsx("p",{role:"status",children:"The source intentionally suppresses an incomplete label; the host supplies the missing-input explanation."}),N?t.jsx(I,{title:"Sample recipe",footerLabel:"Product label fixture",fileName:"sample-recipe",downloadDisabled:D||n,children:f}):f]})}const Et={title:"Patterns/Analysis/Nutrition Labels",component:y,subcomponents:{LabelFrame:I,NutritionLabelFDATemplate:B,NutriScoreBadge:T,TrafficLightsLabel:E,NutritionInfoBox:x},tags:["autodocs"],args:{label:"facts",grade:"C",incomplete:!1,showFrame:!0,downloadDisabled:!1},argTypes:{label:{control:"select",options:["facts","nutri-score","traffic-lights","nutrition-info"]},grade:{control:"inline-radio",options:["A","B","C","D","E","unavailable"]}},parameters:{docs:{description:{component:`Actual product label renderers and shared LabelFrame. The fixture values use the component's typed, deserialized result shapes; no backend calculation, current regulatory claim or compliance validation is implied. The authored pack graphics preserve their black/white or grade/traffic colors in both themes, independently of the surrounding application surface.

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
