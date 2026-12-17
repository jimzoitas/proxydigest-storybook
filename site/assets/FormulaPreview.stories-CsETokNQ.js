import{j as t}from"./iframe-D6pewhp1.js";import{r as w}from"./ai-output-ktpWcuGv.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-COS3pztj.js";import{B as b}from"./button-BLKBIN1n.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DZPszcav.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-Dpj1ACp5.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-x44O6u7R.js";import"./overlay-events-6GcHhC_c.js";import"./as-child-button-J85vstXb.js";import"./AlertDialogTrigger-CUiQpNcM.js";import"./DialogTrigger-DXC1JnGA.js";import"./useIsoLayoutEffect-Dfv8Abo3.js";import"./useRenderElement-BOkd_san.js";import"./useOpenInteractionType-XK8dIsPW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BxmVOsqb.js";import"./useOnMount-BInOW9NF.js";import"./useAnimationFrame-CMkhCmMp.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Brbf8ahD.js";import"./index-XmN2S7Aq.js";import"./index-CPaHu1Xz.js";import"./reason-parts-NMiWu9N9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DW3NF5eN.js";import"./with-selector-F1YhlwaN.js";import"./useValueAsRef-CB4powU5.js";import"./FloatingRootStore-By8YKxzb.js";import"./useOpenChangeComplete-CgIEjE1p.js";import"./useTransitionStatus-BXGxE9SN.js";import"./useValueChanged-ByDUdxQu.js";import"./store-DjIEf7AY.js";import"./useButton-BSnY28uM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-_w7Gpp03.js";import"./composite-DrRmP47D.js";import"./inertValue-Bss01lMJ.js";import"./usePopupHandleStore-vi-6DTNz.js";import"./DialogRoot-C-r947Z9.js";import"./x-3MuzUk32.js";import"./createLucideIcon-BLzo1Hym.js";import"./badge-C3iLjtRH.js";import"./index-B8k91cqS.js";import"./helpers-D0nUmiFZ.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./useTranslation-CBYchShS.js";import"./accordion-DK3r7sf7.js";import"./accordion-D3sajmad.js";import"./slot-BU5P3bhK.js";import"./useRender-DXh4KptO.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-EtrbS5M5.js";import"./useControlled-BTknb7xz.js";import"./CompositeList-D5-uJeQ0.js";import"./useCompositeListItem-B5CFc4jo.js";import"./useCollapsiblePanel-C51iS19E.js";import"./chevron-down-Da0h6baC.js";import"./skeleton-Drx9s_FZ.js";import"./use-api-DpNEfXdT.js";import"./store-VjY3pijT.js";import"./index-BQtWxsvZ.js";import"./enums-BHiarimD.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-D4zoSml7.js";import"./scale-DKaedXFA.js";import"./flask-conical-DyIqt2Xj.js";import"./square-pen-BHeBW17m.js";import"./index-7tiaI5Z_.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-BOou17Cv.js";import"./request-Cx352Kxl.js";import"./trackPosthogEvent-CvJ3wTtP.js";import"./package-x-CSFAjC5d.js";import"./arrow-up-right-DuWuAPdx.js";import"./chunk-WWGJGFF6-epQu7zsC.js";import"./badge-CY5Olms-.js";import"./cn-M6QGW1UD.js";import"./Indicator-3D5mHkI5.js";import"./Button-GXEbivW2.js";import"./loader-circle-BfTKLjxN.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const sr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
