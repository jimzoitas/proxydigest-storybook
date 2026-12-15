import{j as t}from"./iframe-q0WhMuJd.js";import{r as w}from"./ai-output-Ce8cDScY.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CQHHbis6.js";import{B as b}from"./button-C72Tdk4Y.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-B-8evRjx.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BDnRf89A.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D1XGDj7t.js";import"./overlay-events-bXr20kjv.js";import"./as-child-button-C8Sq_Q2s.js";import"./AlertDialogTrigger-ChT-M2cf.js";import"./DialogTrigger-DddZ5zo2.js";import"./useIsoLayoutEffect-ZAIUo9gj.js";import"./useRenderElement-BNez6mGm.js";import"./useOpenInteractionType-C67Z91u4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-h-atwNiu.js";import"./useOnMount-D_fyzMOM.js";import"./useAnimationFrame-BMx7XtIl.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BndZaRuA.js";import"./index-CQNygJfV.js";import"./index-BM6qMXs5.js";import"./reason-parts-BApRw-7F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-aUSE7rvp.js";import"./with-selector-DekU50WY.js";import"./useValueAsRef-DqQEw2Jk.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DDVu3xzn.js";import"./useOpenChangeComplete-DFI2w5Ja.js";import"./useTransitionStatus-BCZCHHV2.js";import"./useValueChanged-B-E6eZMM.js";import"./store-CIOaRZ9Q.js";import"./useButton-BE9lIOfk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-Ba44lrUY.js";import"./composite-DrRmP47D.js";import"./inertValue-DxQrpCx0.js";import"./usePopupHandleStore-CvsGHaDY.js";import"./DialogRoot-CKvK-FiU.js";import"./x-D2ISoifC.js";import"./createLucideIcon-B6Bqyevd.js";import"./badge-hKyDPC_e.js";import"./index-B8k91cqS.js";import"./helpers-CoXhEuIy.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-Chm3IC9c.js";import"./accordion-B7wujsph.js";import"./accordion-B2HCGdFl.js";import"./slot-CklJry_t.js";import"./useRender-ppjRKn2R.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-BsYafLYx.js";import"./useControlled-DeuBmxKT.js";import"./CompositeList-lisMs2Xt.js";import"./useCompositeListItem-C_eY4fSd.js";import"./useCollapsiblePanel-Bw1bx7Ff.js";import"./chevron-down-ClV1moSk.js";import"./skeleton-DylrG5ac.js";import"./use-api--D2I4cvl.js";import"./store-BIzjFBnj.js";import"./index-BQtWxsvZ.js";import"./enums-CoPQ_Ex8.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-iTd7hzmK.js";import"./scale-BSLTuDIn.js";import"./flask-conical-DciKUnd4.js";import"./square-pen-G9_1Ir5b.js";import"./index-BuQn5R5Y.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-BsmiGK33.js";import"./request-2-Fn2Yss.js";import"./trackPosthogEvent-CF4QFa93.js";import"./package-x-CcrtJYA3.js";import"./arrow-up-right-QSuSxM9i.js";import"./chunk-WWGJGFF6-ClxLNDQ6.js";import"./badge-B8K1ffLO.js";import"./cn-M6QGW1UD.js";import"./Indicator-CTBWqFBg.js";import"./Button-e-iYZW9X.js";import"./loader-circle-Dr8ajjn6.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
