import{j as t}from"./iframe-BoKmal37.js";import{r as w}from"./ai-output-BVw5x5EQ.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-DmVsGBWT.js";import{B as b}from"./button-C5PsetZu.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-JwEO6Th_.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-Bhk4iY3U.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BkGDQ09k.js";import"./overlay-events-BI-XB-08.js";import"./as-child-button-D_TVKb1I.js";import"./AlertDialogTrigger-BE09b3BC.js";import"./DialogTrigger-B9NrPI4i.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./useRenderElement--7wbqivH.js";import"./useOpenInteractionType-Wzyrf-l5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CH7IJNrN.js";import"./useOnMount-B3EognQt.js";import"./useAnimationFrame-cxghULwK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BR2X5egf.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./reason-parts-DlQXkloK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-FSAP1RMO.js";import"./with-selector-CPAqP17f.js";import"./useValueAsRef-DsQJubK9.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CGb7ibj8.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./useTransitionStatus-BvptUQzi.js";import"./useValueChanged-BNqvqEcQ.js";import"./store-LXd43gM2.js";import"./useButton-DoSxRSrh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DrPWo2yB.js";import"./composite-DrRmP47D.js";import"./inertValue-DXTdNiSv.js";import"./usePopupHandleStore-cBpD9D2T.js";import"./DialogRoot-DpjpdMDw.js";import"./x-tcju9kru.js";import"./createLucideIcon-DGnR6i5e.js";import"./badge-ClELnmW5.js";import"./index-B8k91cqS.js";import"./helpers-DFQa_F61.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-CICRnEQL.js";import"./accordion-Ckw46R4Q.js";import"./accordion-CShtTQ01.js";import"./slot-By_Q2vuH.js";import"./useRender-BYbPOVf9.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-B45_1K0X.js";import"./useControlled-gLTV26S_.js";import"./CompositeList-CBvDRWYd.js";import"./useCompositeListItem-PGOtOcD6.js";import"./useCollapsiblePanel-_0EoeuqG.js";import"./chevron-down-7GFgzRFR.js";import"./skeleton-DyEdS5JQ.js";import"./use-api-BRlu1w81.js";import"./store-C0J1AL_m.js";import"./index-BQtWxsvZ.js";import"./enums-MRLZOKaz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DEWG3dXN.js";import"./scale-Dk0Bhp-P.js";import"./flask-conical-DMkCpg1Q.js";import"./square-pen-Byu2sl17.js";import"./index-DXgBvtSB.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-DuH_0jw2.js";import"./request-CWtbfeFi.js";import"./trackPosthogEvent-UuXPOaKi.js";import"./package-x-CspQYhZE.js";import"./arrow-up-right-DyNmLQT8.js";import"./chunk-WWGJGFF6-Bd-G-f69.js";import"./badge-CyhN2s6m.js";import"./cn-M6QGW1UD.js";import"./Indicator-CdwItdhC.js";import"./Button-KD4cC_r7.js";import"./loader-circle-B1OTpYYh.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const mr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,mr as __namedExportsOrder,pr as default};
