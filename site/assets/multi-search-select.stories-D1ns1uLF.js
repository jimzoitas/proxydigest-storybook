import{j as i,r as S}from"./iframe-D3pIidsu.js";import{i as E}from"./input-sizes-qP4DkxkQ.js";/* empty css                      */import{M as B}from"./multi-search-select-CsFqEmG8.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./field-presentation-DpmZzs7k.js";import"./numeric-defaults-CEb0hA8-.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./command-parts-DZhM5Hlj.js";import"./slot-DNXUOYhi.js";import"./useRender-KrWdzQwH.js";import"./useRenderElement-BvM6FtnP.js";import"./Input-D2a6xPU4.js";import"./useIsoLayoutEffect-Df5ZU16Z.js";import"./useTimeout-tlnq5QSv.js";import"./useOnMount-B-Y30Gqm.js";import"./useLabelableId-DBMpliK5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DJFmhM5g.js";import"./reason-parts-ChcS7rda.js";import"./useValueChanged-ChjeA-Va.js";import"./search-GbNOUeUH.js";import"./createLucideIcon-I5Bt1XBP.js";import"./popover-BPww2RtZ.js";/* empty css                 */import"./overlay-anchored-gjjT3V-t.js";import"./TooltipProvider-c75YCsZk.js";import"./ReactStore-Bit35Lzj.js";import"./index-BTRuPAwt.js";import"./index-C47OQs3e.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-tAmYmQso.js";import"./with-selector-BbsTUqys.js";import"./FloatingRootStore-BNdwPbyW.js";import"./useOpenChangeComplete-DXbFiLUa.js";import"./useAnimationFrame-0aJsgPJ2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_bPRChf.js";import"./store-ymxBurwk.js";import"./useValueAsRef-KBKeBDVy.js";import"./safePolygon-BPffhyW_.js";import"./useFocus-DbIkiuxd.js";import"./usePopupHandleStore-DzOc4F9l.js";import"./FloatingPortalLite-C4EFydJQ.js";import"./usePositioner-BpnMWLA4.js";import"./DirectionContext-CK7Y1UEa.js";import"./as-child-button-zwmtprxj.js";import"./overlay-events-DDM41l3m.js";/* empty css                            */import"./PopoverPopup-TIlAoveY.js";import"./useButton-C5blknwS.js";import"./useTriggerFocusGuards-DtNvbKeR.js";import"./useOpenInteractionType-CoqEDSmK.js";import"./inertValue-Cv1ZIFWW.js";import"./useTriggerSwitchTransition-BWlY7EYr.js";import"./useAnchoredPopupScrollLock-t0FESje1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dr3hjLiJ.js";import"./PreviewCardPopup-D1JcKpL7.js";import"./use-group-length-DhWdBc_C.js";import"./ProxyLoader-Bas06dw3.js";import"./useTranslation-eQM67akj.js";import"./Typography-CGC5By5x.js";import"./tooltip-k1e7uxVn.js";import"./x-ASgunnQh.js";const{expect:n,fn:x,userEvent:a,within:s}=__STORYBOOK_MODULE_TEST__,r=[{value:"oats",label:"Oats",group:"Grains"},{value:"rice",label:"Rice",group:"Grains"},{value:"almond",label:"Almond",group:"Nuts"},{value:"locked",label:"Unavailable",group:"Other",disable:!0}],I=t=>Promise.resolve(r.filter(e=>e.label.toLowerCase().includes(t.toLowerCase())));function k(t){const[e,T]=S.useState(t.value??[]),[f,w]=S.useState("Ready");return i.jsxs("div",{className:"pf-story-multi-search-select-popup-frame",children:[i.jsx(B,{...t,value:e,onChange:o=>{T(o),t.onChange?.(o)},onCreate:(o,C)=>{w(`Created ${o}`),t.onCreate?.(o,C)},onMaxSelected:o=>{w(`Selection limit reached: ${o}`),t.onMaxSelected?.(o)}}),i.jsxs("p",{className:"pf-story-note",children:["Selected:"," ",i.jsx("output",{"aria-label":"Selected ingredients",children:e.map(o=>o.label).join(", ")||"None"})]}),i.jsx("p",{role:"status","aria-label":"Selection notice",children:f})]})}const ze={title:"Components/Inputs/Multiple selector",id:"components-inputs-selection-multiple-selector",component:B,tags:["autodocs"],parameters:{docs:{description:{component:"The product's chip-based multiple selection field. value/onChange is the controlled selection; options is the live option list, defaultOptions is the initial list. Options support fixed, disable and a groupBy metadata key. creatable emits an optimistic onChange plus onCreate(value, fullSelection); persist new entities in onCreate before saving references. maxSelected/onMaxSelected enforce a selection limit. onSearch or onSearchSync supply remote/custom search, with delay and triggerSearchOnFocus. commandProps.label supplies the shared Command input's accessible name; inputProps forwards other input attributes. singleLine keeps chips on one line; portalDropdown escapes clipping ancestors but the current source documents degraded arrow navigation in this mode. Fixed chips cannot be removed; disabled locks all removal. No backend persistence is performed by the specimen."}},controls:{include:["controlSize","value","placeholder","disabled","creatable","maxSelected","groupBy","singleLine","portalDropdown","hideClearAllButton","hidePlaceholderWhenSelected","selectFirstItem"]}},args:{value:[],options:r,placeholder:"Choose ingredients",disabled:!1,creatable:!1,maxSelected:3,groupBy:"",singleLine:!1,portalDropdown:!1,hideClearAllButton:!1,hidePlaceholderWhenSelected:!1,selectFirstItem:!1,commandProps:{label:"Ingredients"},inputProps:{"aria-label":"Ingredients"},onChange:x(),onCreate:x(),onMaxSelected:x()},argTypes:{controlSize:{control:"inline-radio",options:E},value:{control:"object"},placeholder:{control:"text"},disabled:{control:"boolean"},creatable:{control:"boolean"},maxSelected:{control:{type:"number",min:1}},groupBy:{control:"inline-radio",options:["","group"]},singleLine:{control:"boolean"},portalDropdown:{control:"boolean"},hideClearAllButton:{control:"boolean"},hidePlaceholderWhenSelected:{control:"boolean"},selectFirstItem:{control:"boolean"}},render:t=>i.jsx(k,{...t},JSON.stringify([t.value,t.groupBy,!!t.onSearch]))},c={play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByRole("combobox",{name:"Ingredients"})),await a.click(e.getByTestId("multi-search-select-option-oats")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("Oats"),await a.click(e.getByTestId("multi-search-select-clear-all")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("None")}},l={args:{groupBy:"group"}},p={args:{value:[{...r[0],fixed:!0},r[1]]},play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByTestId("multi-search-select-clear-all")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/),await n(e.getByRole("button",{name:"Remove"})).toBeDisabled()}},m={args:{disabled:!0,value:[r[0],r[1]]}},d={args:{creatable:!0},play:async({canvasElement:t})=>{const e=s(t);await a.type(e.getByRole("combobox",{name:"Ingredients"}),"Quinoa"),await a.click(e.getByRole("option",{name:/Create.*Quinoa/i})),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("Quinoa"),await n(e.getByRole("status",{name:"Selection notice"})).toHaveTextContent("Created Quinoa")}},u={args:{maxSelected:1,value:[r[0]]},play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByRole("combobox",{name:"Ingredients"})),await a.click(e.getByTestId("multi-search-select-option-rice")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/),await n(e.getByRole("status",{name:"Selection notice"})).toHaveTextContent("Selection limit reached: 1")}},g={args:{onSearch:I,options:void 0,delay:100,triggerSearchOnFocus:!0},play:async({canvasElement:t})=>{const e=s(t);await a.type(e.getByRole("combobox",{name:"Ingredients"}),"alm"),await a.click(await e.findByTestId("multi-search-select-option-almond")),await n(e.getByLabelText("Selected ingredients")).toHaveTextContent("Almond")}},y={args:{singleLine:!0,value:r.slice(0,3)}},v={args:{portalDropdown:!0},parameters:{docs:{description:{story:"Use when clipping ancestors require a portal. The source preserves pointer and text filtering behavior; cross-portal arrow-key navigation is a documented limitation, not claimed as complete keyboard coverage."}}}},h={args:{onSearch:()=>new Promise(()=>{}),triggerSearchOnFocus:!0},parameters:{docs:{description:{story:"Focus the field to show the real async loading indicator. This fixture intentionally keeps the local search pending and sends no network request."}}},play:async({canvasElement:t})=>{const e=s(t);await a.click(e.getByRole("combobox",{name:"Ingredients"})),await n(await e.findByTestId("loader")).toBeVisible()}},b={args:{options:[],delay:100,emptyIndicator:"No matching ingredients"},play:async({canvasElement:t})=>{const e=s(t);await a.type(e.getByRole("combobox",{name:"Ingredients"}),"unlisted"),await n(await e.findByText("No matching ingredients")).toBeVisible()}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", {
      name: "Ingredients"
    }));
    await userEvent.click(canvas.getByTestId("multi-search-select-option-oats"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("Oats");
    await userEvent.click(canvas.getByTestId("multi-search-select-clear-all"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("None");
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    groupBy: "group"
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: [{
      ...options[0],
      fixed: true
    }, options[1]]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("multi-search-select-clear-all"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/);
    await expect(canvas.getByRole("button", {
      name: "Remove"
    })).toBeDisabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    value: [options[0], options[1]]
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    creatable: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("combobox", {
      name: "Ingredients"
    }), "Quinoa");
    await userEvent.click(canvas.getByRole("option", {
      name: /Create.*Quinoa/i
    }));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("Quinoa");
    await expect(canvas.getByRole("status", {
      name: "Selection notice"
    })).toHaveTextContent("Created Quinoa");
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    maxSelected: 1,
    value: [options[0]]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", {
      name: "Ingredients"
    }));
    await userEvent.click(canvas.getByTestId("multi-search-select-option-rice"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent(/^Oats$/);
    await expect(canvas.getByRole("status", {
      name: "Selection notice"
    })).toHaveTextContent("Selection limit reached: 1");
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    onSearch: search,
    options: undefined,
    delay: 100,
    triggerSearchOnFocus: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("combobox", {
      name: "Ingredients"
    }), "alm");
    await userEvent.click(await canvas.findByTestId("multi-search-select-option-almond"));
    await expect(canvas.getByLabelText("Selected ingredients")).toHaveTextContent("Almond");
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    singleLine: true,
    value: options.slice(0, 3)
  }
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    portalDropdown: true
  },
  parameters: {
    docs: {
      description: {
        story: "Use when clipping ancestors require a portal. The source preserves pointer and text filtering behavior; cross-portal arrow-key navigation is a documented limitation, not claimed as complete keyboard coverage."
      }
    }
  }
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    onSearch: () => new Promise<Option[]>(() => {
      /* Keep this loading specimen pending. */
    }),
    triggerSearchOnFocus: true
  },
  parameters: {
    docs: {
      description: {
        story: "Focus the field to show the real async loading indicator. This fixture intentionally keeps the local search pending and sends no network request."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox", {
      name: "Ingredients"
    }));
    await expect(await canvas.findByTestId("loader")).toBeVisible();
  }
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    options: [],
    delay: 100,
    emptyIndicator: "No matching ingredients"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("combobox", {
      name: "Ingredients"
    }), "unlisted");
    await expect(await canvas.findByText("No matching ingredients")).toBeVisible();
  }
}`,...b.parameters?.docs?.source}}};const We=["Playground","Grouped","FixedSelection","Disabled","Creatable","SelectionLimit","AsyncSearch","SingleLine","PortalDropdown","Loading","EmptyResults"];export{g as AsyncSearch,d as Creatable,m as Disabled,b as EmptyResults,p as FixedSelection,l as Grouped,h as Loading,c as Playground,v as PortalDropdown,u as SelectionLimit,y as SingleLine,We as __namedExportsOrder,ze as default};
