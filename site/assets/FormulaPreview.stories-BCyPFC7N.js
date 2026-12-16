import{j as t}from"./iframe-CePv-lBW.js";import{r as w}from"./ai-output-DILxHC2L.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CNLBM1pJ.js";import{B as b}from"./button-BP8JDyTn.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DpSmL2hM.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-Cp4-KQek.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cp_-qfu6.js";import"./overlay-events-CAiV9Psu.js";import"./as-child-button-DEqCZMsU.js";import"./AlertDialogTrigger-CCDyURFJ.js";import"./DialogTrigger-l2-Pl0Qa.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./useRenderElement-CMBnKgDV.js";import"./useOpenInteractionType-D0e4EEH0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DPofB2XJ.js";import"./useOnMount-CWOdLxsK.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-_IAzJR7R.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./reason-parts-Bw5MM_FC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./useValueAsRef-MDqLawUC.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./useTransitionStatus-4LO6T39z.js";import"./useValueChanged-H0fOaYiV.js";import"./store-Bp7sAq7b.js";import"./useButton-D8Q-0Sn6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CADWuBAL.js";import"./composite-DrRmP47D.js";import"./inertValue-H5k_05Lu.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./DialogRoot-BL_3e7kJ.js";import"./x-NGnIr3j0.js";import"./createLucideIcon-DiXqwjyw.js";import"./badge-DJBQvPS_.js";import"./index-B8k91cqS.js";import"./helpers-D7iKrbFA.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-D0tu5PHh.js";import"./accordion-DxxW2vCA.js";import"./accordion-CWNb0cIW.js";import"./slot-BvsdG_Xk.js";import"./useRender-iarS9i92.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DS39TpMD.js";import"./useControlled-DOntP4aX.js";import"./CompositeList-D0xMZE7u.js";import"./useCompositeListItem-B_g9J-wp.js";import"./useCollapsiblePanel-BolRFek6.js";import"./chevron-down-DC81Za3x.js";import"./skeleton-VqzwWE4i.js";import"./use-api-CLKoV09Z.js";import"./store-D6N6ILkR.js";import"./index-BQtWxsvZ.js";import"./enums-JnhNNOqu.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DvQAttju.js";import"./scale-CyzBg3Wq.js";import"./flask-conical-CZ7GabSR.js";import"./square-pen-xxhIwSCH.js";import"./index-C1QeKgjd.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-D-3E_9PC.js";import"./request-D6nYQZO_.js";import"./trackPosthogEvent-C-XLCHQw.js";import"./package-x-DnVJtIkU.js";import"./arrow-up-right-DdehA1Ga.js";import"./chunk-WWGJGFF6-BjJMnpaF.js";import"./badge-CtBGR-p9.js";import"./cn-M6QGW1UD.js";import"./Indicator-7p4dvaAo.js";import"./Button-labQxlQU.js";import"./loader-circle-DMcvv_z5.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},s={},p={play:async({canvasElement:e})=>{const r=i(e).getByRole("button",{name:"@Oat cocoa drink"});await a(r).toHaveAttribute("data-variant","secondary"),r.focus(),await y.keyboard("{Enter}");const o=i(await i(document.body).findByRole("dialog"));await a(await o.findByText("Oat flour")).toBeVisible(),await a(await o.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await a(i(document.body).queryByRole("dialog")).not.toBeInTheDocument(),await a(r).toHaveFocus()}},m={args:{surface:"preview"},play:async({canvasElement:e})=>{await a(await i(e).findByText("Mix beverage")).toBeVisible()}},c={args:{surface:"preview"},parameters:{msw:{handlers:w("loading")}}},l={args:{surface:"preview"},parameters:{msw:{handlers:w("error")}},play:async({canvasElement:e})=>{await a(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},d={args:{surface:"preview"},parameters:{msw:{handlers:w("empty")}}},u={args:{surface:"preview",formulaId:""}},g={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},n={args:{surface:"preview"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const mention = within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    });
    await expect(mention).toHaveAttribute("data-variant", "secondary");
    mention.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    await expect(mention).toHaveFocus();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("error")
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Local recipe preview unavailable")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "dialog"
  },
  parameters: {
    docs: {
      description: {
        story: "Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."
      }
    }
  }
}`,...g.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const pr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,pr as __namedExportsOrder,sr as default};
