import{j as e,r as W}from"./iframe-BsAl6Sa_.js";import{C as b,h as z,i as P,e as h,d,j as F,f as O,k as U,l as D,g as l,m as K,a as $,b as Y,c as J}from"./combobox-BDlc1Gfy.js";import{i as Q}from"./input-sizes-Ca1GUdUz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Deo0ITTL.js";import"./x-BX3e9e0i.js";import"./createLucideIcon-EFLhlGgX.js";import"./useRender-LQO7Jkv8.js";import"./useRenderElement-gHkvd7fG.js";import"./search-C9T-S8DA.js";import"./input-DwOQru7j.js";import"./Input-CN2GkIu1.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useTimeout-C1qVtmOK.js";import"./useOnMount-DYUkjYsl.js";import"./useSetFieldFocused-Dp_0VIDL.js";import"./useBaseUiId-0TWKCUhR.js";import"./reason-parts-DqKsdC5t.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-2gSlFyzD.js";import"./floating-BNEmHnI0.js";import"./check-04HTCRAw.js";import"./chevron-down-BMkjelGs.js";import"./useControlled-rr0lp921.js";import"./ListboxSeparator-oWZY-59H.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./useAnimationFrame-gSJXAqu9.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DQDyePqS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DSRaxZ7I.js";import"./getHighlightReason-D6S-3Njv.js";import"./getPseudoElementBounds-uO4QQEfo.js";import"./serializeValue-B8e3iXO-.js";import"./filter-LwaSm4Gh.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-DYFXQBf0.js";import"./DirectionContext-DV8-hmN6.js";import"./useTypeahead-6Z4259V1.js";import"./CompositeList-D8hnLZk9.js";import"./useCompositeListItem-BZXHJN1L.js";import"./useButton-x1zgUIn0.js";import"./inertValue-BuS5X-bJ.js";import"./usePositioner-C5c3j8Uw.js";import"./useAnchoredPopupScrollLock-DGsanrxM.js";import"./useInitialLiveRegionTextMutation-CIXtoX7i.js";const{expect:i,userEvent:p,waitFor:G,within:r}=__STORYBOOK_MODULE_TEST__,X=["Apple","Banana","Cherry","Grape","Mango","Pear"],H=["Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season",...Array.from({length:59},(t,n)=>`Ingredient ${n+1}`)];function _(){return e.jsx(O,{children:t=>e.jsx(l,{value:t,children:t},t)})}function Z({size:t,disabled:n,multiple:o,invalid:a,placement:m,triggerAppearance:s,valueLayout:g,width:u,defaultOpen:I,defaultInputValue:k,items:c}){const x=a||void 0,N=m==="input"&&!o;return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(b,{items:c,multiple:o,disabled:n,defaultOpen:I,defaultInputValue:k,defaultValue:o?[c[0],c[2]]:void 0,children:[N?e.jsx(d,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t,"aria-invalid":x}):e.jsx(z,{"aria-label":"Ingredient",appearance:s,size:t,"aria-invalid":x,valueLayout:g,children:e.jsx(P,{placeholder:"Pick ingredients"})}),e.jsxs(h,{width:u,children:[!N&&e.jsx(d,{"aria-label":"Search ingredients",placeholder:"Search",size:"small"}),e.jsx(F,{children:"No ingredients found"}),e.jsx(_,{})]})]})})})}const lt={title:"Design System Package/Combobox",parameters:{layout:"fullscreen"},args:{size:"medium",disabled:!1,multiple:!1,invalid:!1,placement:"input",triggerAppearance:"default",valueLayout:"single-line",width:"default",defaultOpen:!1,items:X},argTypes:{size:{control:"inline-radio",options:Q},disabled:{control:"boolean"},multiple:{control:"boolean"},invalid:{control:"boolean"},placement:{control:"inline-radio",options:["input","popup"]},triggerAppearance:{control:"inline-radio",options:["default","inline"],if:{arg:"placement",eq:"popup"},description:"Use inline for compact values next to a label. The popup keeps its own width."},valueLayout:{control:"inline-radio",options:["single-line","multiline"],if:{arg:"placement",eq:"popup"}},width:{control:"inline-radio",options:["default","search"]},defaultOpen:{table:{disable:!0}},defaultInputValue:{table:{disable:!0}},items:{table:{disable:!0}}},render:t=>e.jsx(Z,{...t})},f={},y={args:{defaultOpen:!0}},w={args:{defaultOpen:!0,placement:"popup",multiple:!0}},v={parameters:{controls:{disable:!0},docs:{description:{story:"Set the ComboboxTrigger appearance to inline for a short value beside a label. The transparent trigger fits the value and keeps the chevron, visible keyboard focus and validation cue. Long values truncate within the available width. Use the search width on ComboboxContent to size the popup independently. Keep the default appearance for a full form field."}}},render:()=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsxs("div",{className:"pf-combobox-story-field",children:[e.jsx("span",{id:"recipe-currency-label",children:"Recipe currency"})," ",e.jsxs(b,{items:["Euro (EUR)","US dollar (USD)","Pound (GBP)"],defaultValue:"Euro (EUR)",children:[e.jsx(z,{appearance:"inline","aria-labelledby":"recipe-currency-label",children:e.jsx(P,{})}),e.jsxs(h,{width:"search",children:[e.jsx(d,{"aria-label":"Search currencies"}),e.jsx(F,{children:"No currencies found"}),e.jsx(_,{})]})]})]})}),play:async({canvasElement:t})=>{const n=r(t).getByRole("combobox",{name:"Recipe currency"});await p.click(n);const o=r(t.ownerDocument.body),a=await o.findByRole("combobox",{name:"Search currencies"});await p.type(a,"USD"),await p.click(await o.findByRole("option",{name:"US dollar (USD)"})),await G(()=>i(n).toHaveTextContent("US dollar (USD)")),await i(n).toHaveAttribute("aria-expanded","false")}},E={name:H[0],metadata:"Supplier catalogue · Cold extraction, first harvest, single-estate production"},L={name:"Oat protein concentrate with a high fibre content for plant-based beverages and baking",metadata:"Organisation ingredient · Product reference OATPROTEINCONCENTRATEHIGHPROTEINHIGHFIBRE2026"},q=[{name:"Chickpea flour"},{name:"Brown rice flour",metadata:"Organization ingredient · BRF-204"},E,L];function V({item:t}){return e.jsxs("span",{children:[e.jsx("span",{children:t.name}),t.metadata&&e.jsx("span",{className:"pf-combobox-story-metadata",children:t.metadata})]})}function M({size:t,defaultValue:n,defaultOpen:o=!1}){return e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-review-field",children:e.jsxs(b,{items:q,defaultValue:n,defaultOpen:o,itemToStringLabel:a=>a.name,children:[e.jsx(z,{"aria-label":"Ingredient",size:t,valueLayout:"multiline",children:e.jsx(P,{children:a=>a?e.jsx(V,{item:a}):"Pick an ingredient"})}),e.jsxs(h,{width:"search",children:[e.jsx(d,{"aria-label":"Search ingredients",placeholder:"Search ingredients"}),e.jsx(O,{children:a=>e.jsx(l,{value:a,children:e.jsx(V,{item:a})},a.name)})]})]})})})}const C={parameters:{controls:{include:["size"]},docs:{description:{story:"Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."}}},render:({size:t})=>e.jsx(M,{size:t,defaultValue:q[0]}),play:async({canvasElement:t})=>{const n=r(t).getByRole("combobox",{name:"Ingredient"}),o=r(t.ownerDocument.body),a=n.getBoundingClientRect().height;await p.click(n),await p.type(await o.findByRole("combobox",{name:"Search ingredients"}),"Brown"),await o.findByRole("option",{name:/^Brown rice flour/}),await p.keyboard("{ArrowDown}{Enter}");const m=await r(n).findByText("Organization ingredient · BRF-204");if(await G(()=>i(n).toHaveFocus()),a>0){const s=n.getBoundingClientRect();await i(s.height).toBeGreaterThanOrEqual(a),await i(m.getBoundingClientRect().bottom).toBeLessThanOrEqual(s.bottom)}}},B={parameters:{controls:{include:["size"]},docs:{description:{story:"Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."}}},render:({size:t})=>e.jsx(M,{size:t,defaultValue:E,defaultOpen:!0}),play:async({canvasElement:t})=>{const o=await r(t.ownerDocument.body).findByRole("listbox"),a=r(o).getByRole("option",{selected:!0}),m=[r(a).getByText(E.name),r(o).getByText(L.name)],s=r(o).getByText(L.metadata);await i(r(a).getByText(E.metadata)).toBeVisible();const g=r(t).getByRole("combobox",{name:"Ingredient"}),u=o.closest(".pf-combobox-popup");u&&g.clientWidth>0&&await G(()=>{const I=parseFloat(getComputedStyle(u).getPropertyValue("--available-width")),k=Math.min(I,Math.max(400,g.getBoundingClientRect().width));i(u.getBoundingClientRect().width).toBeCloseTo(k,0);const c=t.ownerDocument.createRange();for(const x of m)c.selectNodeContents(x),i(c.getClientRects().length).toBeGreaterThan(1);i(s.scrollWidth).toBeLessThanOrEqual(s.clientWidth+1)})}},j={args:{defaultOpen:!0,defaultInputValue:"zzz"}},S={args:{defaultOpen:!0,items:H}},R={render:({size:t})=>e.jsx("div",{className:"pf-combobox-story-frame",children:e.jsx("div",{className:"pf-combobox-story-field",children:e.jsxs(b,{defaultOpen:!0,children:[e.jsx(d,{"aria-label":"Ingredient",placeholder:"Search ingredients",size:t}),e.jsx(h,{children:e.jsxs(O,{children:[e.jsxs(U,{children:[e.jsx(D,{children:"Fruit"}),e.jsx(l,{value:"Apple",children:"Apple"}),e.jsx(l,{value:"Pear",children:"Pear"})]}),e.jsx(K,{}),e.jsxs(U,{children:[e.jsx(D,{children:"Berries"}),e.jsx(l,{value:"Cherry",children:"Cherry"}),e.jsx(l,{value:"Grape",disabled:!0,children:"Grape"})]})]})})]})})})},A=["Sensory panel","Texture","Taste"];function ee(){const[t,n]=W.useState(A.slice(0,2));return e.jsxs(b,{multiple:!0,value:t,onValueChange:n,items:A,children:[e.jsxs($,{size:"small",appearance:"borderless",children:[t.map(o=>e.jsxs(Y,{children:[o,e.jsx(J,{label:`Remove ${o}`})]},o)),e.jsx(d,{"aria-label":"Tags",placeholder:"Add a tag…"})]}),e.jsx(h,{children:e.jsx(O,{children:o=>e.jsx(l,{value:o,children:o},o)})})]})}const T={render:()=>e.jsx(ee,{}),parameters:{controls:{disable:!0}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:"{}",...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...y.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    placement: "popup",
    multiple: true
  }
}`,...w.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "Set the ComboboxTrigger appearance to inline for a short value beside a label. The transparent trigger fits the value and keeps the chevron, visible keyboard focus and validation cue. Long values truncate within the available width. Use the search width on ComboboxContent to size the popup independently. Keep the default appearance for a full form field."
      }
    }
  },
  render: () => <div className="pf-combobox-story-frame">
      <div className="pf-combobox-story-field">
        <span id="recipe-currency-label">Recipe currency</span>{" "}
        <Combobox items={["Euro (EUR)", "US dollar (USD)", "Pound (GBP)"]} defaultValue="Euro (EUR)">
          <ComboboxTrigger appearance="inline" aria-labelledby="recipe-currency-label">
            <ComboboxValue />
          </ComboboxTrigger>
          <ComboboxContent width="search">
            <ComboboxInput aria-label="Search currencies" />
            <ComboboxEmpty>No currencies found</ComboboxEmpty>
            <Items />
          </ComboboxContent>
        </Combobox>
      </div>
    </div>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Recipe currency"
    });
    await userEvent.click(trigger);
    const body = within(canvasElement.ownerDocument.body);
    const search = await body.findByRole("combobox", {
      name: "Search currencies"
    });
    await userEvent.type(search, "USD");
    await userEvent.click(await body.findByRole("option", {
      name: "US dollar (USD)"
    }));
    await waitFor(() => expect(trigger).toHaveTextContent("US dollar (USD)"));
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
}`,...v.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Select an ingredient with metadata to see the field grow. The search popup opens at 400px for this compact field when space permits. Resize the viewport to check the narrower layout."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={reviewIngredients[0]} />,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const page = within(canvasElement.ownerDocument.body);
    const singleLineHeight = trigger.getBoundingClientRect().height;
    await userEvent.click(trigger);
    await userEvent.type(await page.findByRole("combobox", {
      name: "Search ingredients"
    }), "Brown");
    await page.findByRole("option", {
      name: /^Brown rice flour/
    });
    await userEvent.keyboard("{ArrowDown}{Enter}");
    const metadata = await within(trigger).findByText("Organization ingredient · BRF-204");
    await waitFor(() => expect(trigger).toHaveFocus());
    if (singleLineHeight > 0) {
      const field = trigger.getBoundingClientRect();
      await expect(field.height).toBeGreaterThanOrEqual(singleLineHeight);
      await expect(metadata.getBoundingClientRect().bottom).toBeLessThanOrEqual(field.bottom);
    }
  }
}`,...C.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["size"]
    },
    docs: {
      description: {
        story: "Long ingredient names and details wrap inside the search popup, including the checked option. The field keeps its own width."
      }
    }
  },
  render: ({
    size
  }) => <ReviewPicker size={size} defaultValue={oliveOil} defaultOpen />,
  play: async ({
    canvasElement
  }) => {
    const page = within(canvasElement.ownerDocument.body);
    const list = await page.findByRole("listbox");
    const checkedOption = within(list).getByRole("option", {
      selected: true
    });
    const names = [within(checkedOption).getByText(oliveOil.name), within(list).getByText(oatProtein.name)];
    const details = within(list).getByText(oatProtein.metadata);
    await expect(within(checkedOption).getByText(oliveOil.metadata)).toBeVisible();
    const trigger = within(canvasElement).getByRole("combobox", {
      name: "Ingredient"
    });
    const popup = list.closest(".pf-combobox-popup");
    if (popup && trigger.clientWidth > 0) {
      // The portable story runner has no layout. In Storybook, measure the real portal.
      await waitFor(() => {
        const available = parseFloat(getComputedStyle(popup).getPropertyValue("--available-width"));
        const expected = Math.min(available, Math.max(400, trigger.getBoundingClientRect().width));
        expect(popup.getBoundingClientRect().width).toBeCloseTo(expected, 0);
        const range = canvasElement.ownerDocument.createRange();
        for (const name of names) {
          range.selectNodeContents(name);
          expect(range.getClientRects().length).toBeGreaterThan(1);
        }
        expect(details.scrollWidth).toBeLessThanOrEqual(details.clientWidth + 1);
      });
    }
  }
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    defaultInputValue: "zzz"
  }
}`,...j.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    items: longList
  }
}`,...S.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-combobox-story-frame">
      <div className="pf-combobox-story-field">
        <Combobox defaultOpen>
          <ComboboxInput aria-label="Ingredient" placeholder="Search ingredients" size={size} />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxGroup>
                <ComboboxGroupLabel>Fruit</ComboboxGroupLabel>
                <ComboboxItem value="Apple">Apple</ComboboxItem>
                <ComboboxItem value="Pear">Pear</ComboboxItem>
              </ComboboxGroup>
              <ComboboxSeparator />
              <ComboboxGroup>
                <ComboboxGroupLabel>Berries</ComboboxGroupLabel>
                <ComboboxItem value="Cherry">Cherry</ComboboxItem>
                <ComboboxItem value="Grape" disabled>
                  Grape
                </ComboboxItem>
              </ComboboxGroup>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
}`,...R.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <BorderlessTagsExample />,
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...T.parameters?.docs?.source}}};const ct=["Playground","Open","PopupSearch","InlineCurrency","IngredientReview","PopupSearchMultiline","Empty","LongList","WithGroups","BorderlessTags"];export{T as BorderlessTags,j as Empty,C as IngredientReview,v as InlineCurrency,S as LongList,y as Open,f as Playground,w as PopupSearch,B as PopupSearchMultiline,R as WithGroups,ct as __namedExportsOrder,lt as default};
