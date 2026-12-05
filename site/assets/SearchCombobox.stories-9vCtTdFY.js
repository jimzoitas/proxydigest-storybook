import{j as i,r as v}from"./iframe-DzJC_pz5.js";import{i as B,a as C,b as P,r as k}from"./input-presentation-controls-CgnEtg2M.js";import{i as E}from"./input-size-control-C8P5JH2F.js";/* empty css                      */import{S}from"./search-combobox-wrapper-k4ekRBBm.js";import"./preload-helper-PPVm8Dsz.js";import"./info-CLEJcDai.js";import"./createLucideIcon-BpZ0CQ0g.js";import"./search-3h0gJEg4.js";import"./input-sizes-XwbgYqup.js";/* empty css                    */import"./search-combobox-base-CffWc0iP.js";import"./field-presentation-BmEwL-Mr.js";import"./numeric-defaults-DiayYBSE.js";import"./ProxyLoader-36WdCP_U.js";import"./useTranslation-JlW_diyy.js";import"./button-SXdMF_4b.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DDZrYnvb.js";import"./useRender-Dz1yABgN.js";import"./useRenderElement-DI-VUEeH.js";import"./Indicator-EsYnUE34.js";import"./cn-a2cGjBH1.js";import"./Button-CvTGm8Oy.js";import"./useButton-HFbwFBBg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C-XQISZq.js";import"./command-parts-K4FJ-Nvj.js";import"./Input-DJmd19yF.js";import"./useTimeout-jQ2bNSMx.js";import"./useOnMount-BSItqQ9r.js";import"./useLabelableId-CAPxboJc.js";import"./useBaseUiId-gQu3TFJH.js";import"./reason-parts-B8AgFhvu.js";import"./useValueChanged-CBcNcRqB.js";import"./dialog-CLiLxTxj.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-sF6h7Wfq.js";import"./overlay-events-CqE5VsKh.js";import"./as-child-button-DkameqMW.js";import"./AlertDialogTrigger-D_CCfohR.js";import"./DialogTrigger-C-PW8Fip.js";import"./useOpenInteractionType-CbrZB51i.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useAnimationFrame-BX10vh-K.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BQtQpz1U.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./useValueAsRef-cxVSMg3j.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./store-Bs9Xlo-v.js";import"./composite-DrRmP47D.js";import"./inertValue-e_XlmhIm.js";import"./usePopupHandleStore-J8YKADGY.js";import"./DialogRoot-C3FoForl.js";import"./x-DMKDY2Qd.js";import"./popover-DoKF4tgf.js";import"./overlay-anchored-ZJQnzIUs.js";import"./TooltipProvider-nycc2gke.js";import"./safePolygon-CqChea4Q.js";import"./useFocus-Cxo9_t6u.js";import"./FloatingPortalLite-xZ1ua9D2.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";import"./PopoverPopup-C2Pcj2PW.js";import"./useTriggerFocusGuards-C5T1QZ4F.js";import"./useTriggerSwitchTransition-DfGaiZZH.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./ToolbarRootContext-BN5ohzPl.js";import"./PreviewCardPopup-CPQAhTtq.js";import"./use-group-length-D826URfB.js";import"./index.es-DhupnODE.js";import"./badge-C6brVh9d.js";import"./tooltip-core-CWk09Xq1.js";import"./tooltip-DyeMwdHe.js";import"./chevrons-up-down-BZKrLhQ4.js";import"./check-DbM2Lxgy.js";import"./index.module-ARwyyFD5.js";import"./search-combobox-server-DLpYjU5E.js";import"./use-paginated-api-DUY_d5bS.js";import"./request-9O6bgHFv.js";import"./store-C89DISBs.js";import"./index-BQtWxsvZ.js";import"./helpers-BI1VTZ54.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-D15mkPmk.js";import"./schemas-CZ5Z7o0w.js";import"./scale-C-lAMzts.js";import"./flask-conical-m51ARZWo.js";import"./square-pen-CsGZyofW.js";import"./index-CtgZryIr.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./trackPosthogEvent-CSTugvm7.js";import"./jsonApiHandler-3cextLhx.js";const{expect:c,fn:O,userEvent:a,waitFor:I,within:p}=__STORYBOOK_MODULE_TEST__,x=[{value:"oats",label:"Oats",category:"Grain"},{value:"almond",label:"Almond",category:"Nut"},{value:"pea",label:"Pea protein",category:"Protein"}],N=t=>Promise.resolve(x.filter(e=>e.label.toLowerCase().includes(t.toLowerCase()))),L=Array.from({length:24},(t,e)=>({value:`supplier-${e+1}`,label:`Supplier ${String(e+1).padStart(2,"0")}`})),j=(t,e)=>{const o=L.filter(n=>n.label.toLowerCase().includes(t.toLowerCase()));return Promise.resolve({options:o.slice(e*10,(e+1)*10),hasMore:(e+1)*10<o.length})};function A(t){const e=k(t),[o,n]=v.useState(e.selected),[r,f]=v.useState(e.selectedValues);function T(s){r!==void 0?f(s?r.some(w=>w.value===s.value)?r.filter(w=>w.value!==s.value):[...r,s]:[]):n(s),e.onChange(s)}return i.jsxs("div",{className:"pf-story-search-combobox-preview",children:[i.jsx(S,{...e,selected:o,selectedValues:r,onChange:T}),i.jsxs("p",{className:"pf-story-note",children:["Selection:"," ",i.jsx("output",{"aria-label":"Selected options",children:r?r.map(s=>s.label).join(", ")||"None":o?.label??"None"})]})]})}const Ht={title:"Components/Inputs/Search combobox",id:"components-inputs-selection-search-combobox",component:S,tags:["autodocs"],parameters:{docs:{description:{component:"Product search selector with a controlled selected option and onChange callback. isClient + inputOptions selects local filtering; onSearch supplies custom async results; onSearchPage supplies paginated results and takes precedence. Otherwise the wrapper uses endpoint, queryParamName, additionalSearchParamNames, staticFilters, include and transformResponse/valueKey/labelKey through the app API hook. These examples use local fixtures, not live endpoints. selectedValues enables checkmarks for multiple values, but the parent must toggle the array in response to the single-option onChange callback. Each selection closes the popup. Read-only keeps the named trigger focusable and preserves the selected value without opening or changing it. Labels, errors and optional adornments surround the trigger. allowEmpty emits null. renderOption/renderSelected customize content; additionalProps adds metadata badges. Disabled renders the source's No options label. The current popup has a 400px minimum width, and the public isLoading prop is not consumed by client mode; loading in custom/server mode is driven by the data request."}},controls:{include:[...P,"controlSize","placeholder","selected","inputOptions","allowEmpty","disabled","additionalProps"]}},args:{...C,controlSize:"medium",isClient:!0,inputOptions:x,selected:null,placeholder:"Find an ingredient",allowEmpty:!0,disabled:!1,additionalProps:["category"],onChange:O()},argTypes:{...B,controlSize:E,placeholder:{control:"text"},selected:{control:"object"},inputOptions:{control:"object"},allowEmpty:{control:"boolean"},disabled:{control:"boolean"},additionalProps:{control:"object"}},render:t=>i.jsx(A,{...t},JSON.stringify([t.selected,t.selectedValues,t.isClient]))},l={play:async({canvasElement:t})=>{const e=p(t),o=e.getByRole("combobox");await a.click(o);const n=p(document.body),r=await n.findByTestId("search-combobox-input");await a.type(r,"alm"),await c(n.queryByTestId("search-combobox-option-oats")).toBeNull(),await a.click(n.getByTestId("search-combobox-option-almond")),await c(e.getByLabelText("Selected options")).toHaveTextContent("Almond"),await c(o).toHaveAttribute("aria-expanded","false"),await a.click(o),await a.click(n.getByTestId("search-combobox-option-empty")),await c(e.getByLabelText("Selected options")).toHaveTextContent("None")}},m={args:{disabled:!0}},d={args:{inputOptions:[],allowEmpty:!1}},u={args:{selectedValues:[x[0]],placeholder:"Ingredients (toggle a choice)"},play:async({canvasElement:t})=>{const e=p(t);await a.click(e.getByRole("combobox")),await a.click(p(document.body).getByTestId("search-combobox-option-almond")),await c(e.getByLabelText("Selected options")).toHaveTextContent("Oats, Almond")}},g={args:{isClient:!1,onSearch:N},play:async({canvasElement:t})=>{const e=p(t);await a.click(e.getByRole("combobox"));const o=p(document.body);await a.type(o.getByTestId("search-combobox-input"),"pea"),await I(()=>c(o.queryByTestId("search-combobox-option-oats")).toBeNull()),await a.click(await o.findByTestId("search-combobox-option-pea")),await c(e.getByLabelText("Selected options")).toHaveTextContent("Pea protein")}},b={args:{isClient:!1,onSearchPage:j,placeholder:"Find a supplier",additionalProps:[]},parameters:{docs:{description:{story:"The real custom pagination adapter: ten fixtures per page, additional pages on scrolling. onSearchPage takes a zero-based page and returns options plus hasMore. Backend network errors and pagination correctness remain the host's integration responsibility."}}}},h={args:{selected:x[0],renderOption:t=>i.jsxs("span",{children:[t.label," ",i.jsxs("small",{children:["(",String(t.category),")"]})]}),renderSelected:t=>i.jsxs("span",{children:[t.label," · selected ingredient"]})}},y={args:{isClient:!1,onSearch:()=>new Promise(()=>{})},parameters:{docs:{description:{story:"An intentionally pending local search fixture displays the adapter's real request-loading state. No request is sent to a backend."}}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);
    const body = within(document.body);
    const searchbox = await body.findByTestId("search-combobox-input");
    await userEvent.type(searchbox, "alm");
    await expect(body.queryByTestId("search-combobox-option-oats")).toBeNull();
    await userEvent.click(body.getByTestId("search-combobox-option-almond"));
    await expect(canvas.getByLabelText("Selected options")).toHaveTextContent("Almond");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(body.getByTestId("search-combobox-option-empty"));
    await expect(canvas.getByLabelText("Selected options")).toHaveTextContent("None");
  }
}`,...l.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    inputOptions: [],
    allowEmpty: false
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    selectedValues: [options[0]],
    placeholder: "Ingredients (toggle a choice)"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    await userEvent.click(within(document.body).getByTestId("search-combobox-option-almond"));
    await expect(canvas.getByLabelText("Selected options")).toHaveTextContent("Oats, Almond");
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isClient: false,
    onSearch: search
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const body = within(document.body);
    await userEvent.type(body.getByTestId("search-combobox-input"), "pea");
    await waitFor(() => expect(body.queryByTestId("search-combobox-option-oats")).toBeNull());
    await userEvent.click(await body.findByTestId("search-combobox-option-pea"));
    await expect(canvas.getByLabelText("Selected options")).toHaveTextContent("Pea protein");
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    isClient: false,
    onSearchPage: searchPage,
    placeholder: "Find a supplier",
    additionalProps: []
  },
  parameters: {
    docs: {
      description: {
        story: "The real custom pagination adapter: ten fixtures per page, additional pages on scrolling. onSearchPage takes a zero-based page and returns options plus hasMore. Backend network errors and pagination correctness remain the host's integration responsibility."
      }
    }
  }
}`,...b.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    selected: options[0],
    renderOption: option => <span>
        {option.label} <small>({String(option.category)})</small>
      </span>,
    renderSelected: option => <span>{option.label} · selected ingredient</span>
  }
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    isClient: false,
    onSearch: () => new Promise<Option[]>(() => {
      /* Keep this loading specimen pending. */
    })
  },
  parameters: {
    docs: {
      description: {
        story: "An intentionally pending local search fixture displays the adapter's real request-loading state. No request is sent to a backend."
      }
    }
  }
}`,...y.parameters?.docs?.source}}};const Rt=["Playground","Disabled","EmptyOptions","MultipleValues","AsyncSearch","PaginatedSearch","CustomContent","Loading"];export{g as AsyncSearch,h as CustomContent,m as Disabled,d as EmptyOptions,y as Loading,u as MultipleValues,b as PaginatedSearch,l as Playground,Rt as __namedExportsOrder,Ht as default};
