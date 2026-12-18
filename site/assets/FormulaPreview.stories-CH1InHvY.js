import{j as t}from"./iframe-BsWaDHqt.js";import{r as w}from"./ai-output-I0HucnEt.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DXq9qBgE.js";import{B as b}from"./button-BI5PFq43.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-B994p1nm.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-Cq8OonJ_.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CyCmkmy4.js";import"./overlay-events-kHXsfohN.js";import"./as-child-button-DEIPlSWz.js";import"./AlertDialogTrigger-XrSYPzpC.js";import"./DialogTrigger-DlwHB8Uj.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useRenderElement-CvKsBIkS.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-P-2zoOBN.js";import"./useOnMount-80rbhp9Y.js";import"./useAnimationFrame-Cho3v70D.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BZREs-q4.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./reason-parts-DuLMboct.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./useValueAsRef-C9f1SXAP.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useTransitionStatus-D8NKz7cX.js";import"./useValueChanged-Coqvi3_Q.js";import"./store-CDd-jmt-.js";import"./useButton-CSbK7IT3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DBUiQmlb.js";import"./composite-DrRmP47D.js";import"./inertValue-luyojy8A.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./DialogRoot-D_FkMhY0.js";import"./x-BH94DT2E.js";import"./createLucideIcon-BwWV958F.js";import"./badge-Be5sQ5Zd.js";import"./index-B8k91cqS.js";import"./helpers-CSFEu19h.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-BTCJqoWu.js";import"./accordion-C6Z7TeMX.js";import"./accordion-DGxvNKrb.js";import"./slot-BVJbOfSe.js";import"./useRender-CK7ouiCC.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-e2Ls6eIs.js";import"./useControlled-Ha97C00z.js";import"./CompositeList-hAHtTOt3.js";import"./useCompositeListItem-EW1xUIq6.js";import"./useCollapsiblePanel-fAmovz29.js";import"./chevron-down-DS2vjJ2I.js";import"./skeleton-CPTJshua.js";import"./use-api-BqyCPlOz.js";import"./store-Z7TopbTH.js";import"./index-BQtWxsvZ.js";import"./enums-y1BVbk6H.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bix9Yv3h.js";import"./scale-Otj5PJNT.js";import"./flask-conical-BFG20fNr.js";import"./square-pen-rHmrNAyh.js";import"./index-Dpeu1R_6.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-DdpP294V.js";import"./request-CULzBMLM.js";import"./trackPosthogEvent-Bd7Tk3lM.js";import"./package-x-BLtMKhop.js";import"./arrow-up-right-CxFdHv5R.js";import"./chunk-WWGJGFF6-IbepDaBP.js";import"./badge-XzLd0_V5.js";import"./cn-M6QGW1UD.js";import"./Indicator-BegOHyIk.js";import"./Button-BN6Edcgj.js";import"./loader-circle-D8zYGmHq.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
